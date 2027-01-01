/**
 * Draws the hero wall: one WebGL2 fragment shader for the backdrop and the three screens. The curved wall is
 * the inside of a cylinder, solved per pixel (CSS 3D would need every screen cut into slices). On phones the
 * same wall is unrolled, so the active screen is flat.
 */
import { WALL, colorBlend, wrap, type WallGeometry } from '../../../lib/wall';

export interface WallTexture {
  screen: string;
  avif?: string;
  backdrop: string;
  /** Veil color (0 to 255) and its opacity. */
  veil: readonly [number, number, number, number];
}

export interface WallView extends WallGeometry {
  centerY: number;
  /** Corner radius of a screen, in px at the active panel. */
  radius: number;
  pixelRatio: number;
}

export interface WallRenderer {
  resize(width: number, height: number, view: WallView): void;
  draw(position: number): void;
}

const VERTEX = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;

const FRAGMENT = `#version 300 es
precision highp float;
out vec4 color;
uniform vec2 uSize;            // canvas, in device px
uniform float uFocal, uRatio;  // px per radius, device pixel ratio
uniform vec2 uCenter;
uniform float uOffset, uRadius, uFlat, uPosition, uBlend;
uniform ivec2 uPair;           // the projects on both sides of the position
uniform vec4 uVeil[3];
uniform sampler2D uScreen0, uScreen1, uScreen2, uBackdrop0, uBackdrop1, uBackdrop2;
const float STEP = ${WALL.step}, CAMERA = ${WALL.camera}, WIDTH = ${WALL.panelArc}, HEIGHT = ${WALL.panelHeight};

vec3 backdrop(int k, vec2 at) {
  return k == 0 ? texture(uBackdrop0, at).rgb : k == 1 ? texture(uBackdrop1, at).rgb : texture(uBackdrop2, at).rgb;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) / uRatio;
  vec2 size = uSize / uRatio;

  // Backdrop: cover crop, a slight parallax, the veil of the project, then the shade that holds the text.
  float aspect = size.x / size.y;
  const float image = 1.6;
  vec2 q = p / size - .5;
  q *= aspect > image ? vec2(1., image / aspect) : vec2(aspect / image, 1.);
  q *= .88;
  float turn = uPosition - floor(uPosition);
  // During the slow drift only one backdrop contributes to the frame.
  vec3 c;
  if (uBlend < 1.) c = backdrop(uPair.x, q + .5 + vec2(-turn * .05, 0));
  if (uBlend > 0.) {
    vec3 nextColor = backdrop(uPair.y, q + .5 + vec2((1. - turn) * .05, 0));
    c = uBlend == 1. ? nextColor : mix(c, nextColor, uBlend);
  }
  vec4 veil = mix(uVeil[uPair.x], uVeil[uPair.y], uBlend);
  float t = p.y / size.y;
  float shade = t < .35 ? mix(.55, .1, t / .35) : t < .62 ? .1 : mix(.1, .92, (t - .62) / .38);
  c = mix(mix(c, veil.rgb, veil.a), veil.rgb, shade);

  // Wall: the angle of this pixel on the cylinder and its depth; unrolled, the angle is just the distance.
  float u = (p.x - uCenter.x) / uFocal;
  float angle = uFlat > .5 ? u : atan(u) + asin(u * CAMERA / sqrt(1. + u * u));
  float depth = uFlat > .5 ? 1. : cos(angle) + CAMERA;
  float n = floor((angle - uOffset) / STEP + uPosition + .5);
  vec2 local = vec2(angle - uOffset - (n - uPosition) * STEP, (p.y - uCenter.y) * depth / uFocal);
  vec2 edge = abs(local) - vec2(WIDTH, HEIGHT) * .5 + uRadius;
  float gap = length(max(edge, 0.)) + min(max(edge.x, edge.y), 0.) - uRadius;
  float inside = clamp(.5 - gap * uFocal * uRatio / depth, 0., 1.);
  vec2 at = local / vec2(WIDTH, HEIGHT) + .5;
  // Compute gradients before branching so mipmaps remain correct at panel edges.
  vec2 dx = dFdx(at), dy = dFdy(at);
  if (inside > 0. && depth > .2) {
    int k = int(mod(n, 3.));
    vec3 screen = k == 0 ? textureGrad(uScreen0, at, dx, dy).rgb
                : k == 1 ? textureGrad(uScreen1, at, dx, dy).rgb
                         : textureGrad(uScreen2, at, dx, dy).rgb;
    if (uFlat < .5) screen *= 1. - .28 * clamp((depth - .75) / .55, 0., 1.);
    c = mix(c, screen, inside * mix(1., .55, smoothstep(.1, .9, abs(n - uPosition))));
  }

  color = vec4(c + (hash(p) - .5) * .018, 1.);
}`;

async function load(source: string, avif?: string): Promise<HTMLImageElement> {
  const image = new Image();
  if (avif) {
    // Let the browser select one supported format before starting the download.
    const picture = document.createElement('picture');
    const preferred = document.createElement('source');
    preferred.type = 'image/avif';
    preferred.srcset = avif;
    picture.append(preferred, image);
  }
  image.src = source;
  await image.decode();
  return image;
}

/** Null without WebGL2; rejects when an image or the shader fails. Exactly three projects. */
export async function createWallRenderer(canvas: HTMLCanvasElement, projects: WallTexture[]): Promise<WallRenderer | null> {
  const context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!context) return null;
  const gl = context;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('The wall shader could not be created');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);

  const images = await Promise.all([
    ...projects.map((p) => load(p.screen, p.avif)),
    ...projects.map((p) => load(p.backdrop)),
  ]);
  // Asked after the images, so a driver that compiles in parallel does not block the page.
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'The wall shader did not link');
  gl.useProgram(program);
  const at = (name: string) => gl.getUniformLocation(program, name);

  const anisotropy = gl.getExtension('EXT_texture_filter_anisotropic');
  images.forEach((image, unit) => {
    const screen = unit < projects.length;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (anisotropy && screen) gl.texParameterf(gl.TEXTURE_2D, anisotropy.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    gl.uniform1i(at(`${screen ? 'uScreen' : 'uBackdrop'}${unit % projects.length}`), unit);
  });
  gl.uniform4fv(at('uVeil'), projects.flatMap(({ veil: [r, g, b, a] }) => [r / 255, g / 255, b / 255, a]));

  const uPosition = at('uPosition');
  const uBlend = at('uBlend');
  const uPair = at('uPair');
  return {
    resize(width, height, view) {
      canvas.width = Math.round(width * view.pixelRatio);
      canvas.height = Math.round(height * view.pixelRatio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at('uSize'), canvas.width, canvas.height);
      gl.uniform2f(at('uCenter'), view.centerX, view.centerY);
      gl.uniform1f(at('uFocal'), view.focal);
      gl.uniform1f(at('uRatio'), view.pixelRatio);
      gl.uniform1f(at('uOffset'), view.offset);
      gl.uniform1f(at('uRadius'), view.radius / view.focal);
      gl.uniform1f(at('uFlat'), view.flat ? 1 : 0);
    },
    draw(position) {
      const left = Math.floor(position);
      const count = projects.length;
      // Wrapped to one lap of the ring, so the shader keeps its precision after hours of turns.
      gl.uniform1f(uPosition, wrap(position, count));
      gl.uniform1f(uBlend, colorBlend(position));
      gl.uniform2i(uPair, wrap(left, count), wrap(left + 1, count));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
