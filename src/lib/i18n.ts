/** UI strings and locale-aware link helpers, not a content access seam. */
import { getRelativeLocaleUrl } from 'astro:i18n';
import type { Locale, TranslationLink } from './content';
export type { Locale } from './content';
import { chatEn } from './chat/script.en';
import type { ChatCopy } from './chat/script';
import { es } from './dictionaries/es';
import { pt } from './dictionaries/pt';

export interface Dictionary {
  meta: {
    /** Alt text of the site-wide social preview image (og:image:alt). */
    ogImageAlt: string;
    /** Bottom line of the per-page social preview cards. */
    ogSignature: string;
    /** Home <title> and meta description: name and role first, so search results lead with them. */
    homeTitle: string;
    homeDescription: string;
    /** Meta descriptions of the index pages. 140–160 characters (seo.test.ts). */
    workDescription: string;
    notesDescription: string;
    linksDescription: string;
    aboutDescription: string;
    /** "What it is" part of the index titles: "<page> — <what> · Jahat Trinidad". */
    workWhat: string;
    notesWhat: string;
    linksWhat: string;
    aboutWhat: string;
    /** "What it is" for a project whose kind only repeats its name. */
    projectWhat: string;
    /** Name-and-role endings of project and post descriptions, in several lengths (lib/seo.ts metaDescription). */
    projectSignatures: string[];
    postSignatures: string[];
  };
  nav: {
    home: string;
    brand: string;
    navigation: string;
    skipToContent: string;
    links: string;
    work: string;
    experience: string;
    notes: string;
    about: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    /** Mobile menu sheet (board 2812:6152). */
    elsewhere: string;
    availability: string;
    /** Accessible name of the EN / ES / PT switch. */
    language: string;
  };
  home: {
    hero: {
      role: string;
      /** Two lines; the second one takes the accent of the active project. */
      headline: [string, string];
      promise: string;
      cta: string;
      projectsLabel: string;
      position: (current: number, total: number) => string;
      show: (project: string) => string;
      pause: string;
      play: string;
    };
    /** Selected work: cards that open in place (Figma 2826:857). */
    work: {
      marker: string;
      headline: string;
      sub: string;
      seeAll: (count: number) => string;
      open: string;
      close: string;
      /** Heading of an opened card. */
      opened: (project: string) => string;
      rows: { stack: string; owned: string; decision: string };
    };
    /** What you get, over the recording of the Garden (Figma 2826:928). */
    values: {
      marker: string;
      /** Phrases: a line breaks between them. */
      headline: string[];
      sub: string;
      /** Label of how each value is done. */
      how: string;
      rows: { title: string; description: string; practice: string; detail: string }[];
      proof: string;
      gardenTitle: string;
      gardenDescription: string;
      facts: { figure: string; description: string }[];
      gardenLink: string;
      pause: string;
      play: string;
    };
    /** Notes: articles of this site and posts on other sites (Figma 2826:1133). */
    notes: { marker: string; headline: string; latest: string; also: string; inLanguage: Record<Locale, string> };
    /** The university award, between What you get and Experience (Figma 2826:1286). */
    firstPlace: {
      marker: string;
      headline: string;
      problem: string;
      proposal: string;
      place: string;
      link: string;
      photoAlt: string;
      part: {
        marker: string;
        /** Phrases: a line breaks between them. */
        headline: string[];
        text: string;
        /** From calm to danger: green, yellow, orange, red. */
        levels: Record<'green' | 'yellow' | 'orange' | 'red', { name: string; when: string; who: string }>;
        builtLabel: string;
        built: string;
      };
    };
    experience: { marker: string; headline: string; sub: string };
    /** Card that links to the About page (Figma 2826:1116). */
    about: { marker: string; heading: string; text: string; link: string; photosAlt: string };
  };
  work: {
    eyebrow: string;
    headline: string;
    sub: string;
    moreMarker: string;
    /** "\n" breaks the line from 768 px up. */
    moreHeading: string;
    featuredHeading: string;
    solo: string;
    moreSub: string;
    experimentsMarker: string;
    experimentsHeading: string;
    seeProject: string;
    live: string;
    code: string;
    moreExperiments: string;
  };
  caseStudy: {
    allWork: string;
    scrollableTable: (title: string) => string;
    nextProjectHeading: string;
    eyebrow: string;
    openProject: string;
    source: string;
    atAGlance: string;
    problemMarker: string;
    requirements: string;
    constraint: string;
    featuresMarker: string;
    howBuilt: string;
    decisionsMarker: string;
    why: string;
    cost: string;
    mistakesMarker: string;
    growthMarker: string;
    /** The rejected alternative under a decision, as a label: "Instead of: nearest neighbour or 2-opt". */
    insteadOf: (rejected: string) => string;
  };
  notes: {
    headline: string;
    sub: string;
    eyebrow: string;
    allNotes: string;
    writingHeading: string;
    essay: string;
    tutorial: string;
    allWriting: string;
    rssFeed: string;
  };
  experience: {
    carriesOver: string;
    /** Line under a skill: how it shows in the work. */
    inPractice: (what: string) => string;
    now: string;
    groups: Record<'work' | 'volunteering' | 'beyond-class' | 'education', string>;
  };
  /** About page (Figma 2709:15 at 1440, 2712:14 at 768, 2712:314 at 390). */
  about: {
    eyebrow: string;
    headline: string;
    sub: string;
    shortMarker: string;
    shortHeading: string;
    intro: string;
    portraitAlt: string;
    facts: { label: string; value: string }[];
    /** The owner's photos and one design piece. A caption only names what it shows (owner, 2026-12-30). */
    photos: Record<'pine' | 'parrot' | 'bionutricel' | 'town' | 'choir', { alt: string; caption: string }>;
    storyMarker: string;
    storyHeading: string;
    storyNote: string;
    seeExperience: string;
    whyLabel: string;
    /** The owner's own account of why he builds (2026-11-27). */
    why: { label: string; text: string }[];
    pathLabel: string;
    path: { years: string; text: string; photo?: 'bionutricel' | 'town' }[];
    quote: string;
    workMarker: string;
    workHeading: string;
    principles: { title: string; text: string }[];
    notesLink: string;
    educationMarker: string;
    educationHeading: string;
    languagesLabel: string;
    languages: { name: string; level: string }[];
  };
  contact: {
    marker: string;
    headline: string;
    availability: string;
    copyEmail: string;
    linkedIn: string;
    cv: string;
    or: string;
    composerLabel: string;
    send: string;
    copied: string;
  };
  chat: ChatCopy;
  footer: {
    navigate: string;
    elsewhere: string;
    builtWith: string;
    rss: string;
    copyright: (year: number) => string;
  };
  /** Project page v1 (Figma `2769:619`): the lighter technical page of a `tier: project` entry. */
  projectPage: {
    eyebrow: string;
    howMarker: string;
    decisionMarker: string;
  };
  post: {
    readingTime: (minutes: number) => string;
    inThisPost: string; showSections: (count: number) => string; hideSections: string; published: string; updated: string; keepReading: string; copy: string; copied: string; code: string; note: string;
  };
  links: {
    description: string;
    availability: string;
    workTitle: string;
    workSub: (projects: number, caseStudies: number) => string;
    notesTitle: string;
    notesSub: string;
    writeTitle: string;
    writeSub: string;
    cvTitle: string;
    cvSub: string;
    elsewhere: string;
  };
  /** The 404 page. `headline` has two lines. */
  notFound: { title: string; description: string; eyebrow: string; headline: string; sub: string; home: string };
  common: {
    problem: string;
    myPart: string;
    whatItDoes: string;
    teamOf: (size: number) => string;
    /** Screen-reader note on links that leave the site and open a new tab (the ↗ icon says it visually). */
    newTab: string;
  };
}

export const en: Dictionary = {
  meta: {
    ogImageAlt: 'Jahat Trinidad in front of a curved wall of project screens, beside the line "I design products and build them, from first sketch to working code."',
    ogSignature: 'Jahat Trinidad · jahattrinidad.com',
    homeTitle: 'Jahat Trinidad · Design Engineer — Frontend and product',
    homeDescription: 'Jahat Trinidad, design engineer in Lima, Peru. I design and build web products end to end, from the first sketch to the live site. See my projects and notes.',
    workDescription: 'Projects by Jahat Trinidad, design engineer in Lima: case studies, web apps, tools and experiments, each with my part, the stack and links to the code.',
    notesDescription: 'Notes by Jahat Trinidad, design engineer in Lima: essays and tutorials on how I design, build and ship web products, and the decisions behind each one.',
    linksDescription: 'All the links of Jahat Trinidad, design engineer in Lima, Peru: projects, notes, CV, contact, and profiles on GitHub, LinkedIn, YouTube, Instagram and X.',
    workWhat: 'Web products and case studies',
    notesWhat: 'On designing and building',
    linksWhat: 'Profiles, CV and contact',
    aboutDescription: 'About Jahat Trinidad, design engineer in Lima, Peru: how I went from taking things apart to building web products, what I study and how I work.',
    aboutWhat: 'My story, studies and how I work',
    projectWhat: 'Web project',
    projectSignatures: ['By Jahat Trinidad, design engineer.', 'A project in the portfolio of Jahat Trinidad.', 'In the portfolio of Jahat Trinidad, design engineer in Lima.', 'A project in the portfolio of Jahat Trinidad, design engineer in Lima, Peru.', 'From the portfolio of Jahat Trinidad, design engineer in Lima, Peru: what it is and how it works.', 'A project in the portfolio of Jahat Trinidad, design engineer in Lima, Peru, who designs and builds web products.', 'From the portfolio of Jahat Trinidad, design engineer in Lima, Peru: what it does, how it was built and the decisions behind it.'],
    postSignatures: ['By Jahat Trinidad, design engineer.', 'A note by Jahat Trinidad, design engineer in Lima.', 'A note by Jahat Trinidad, design engineer in Lima, on the web.', 'A note by Jahat Trinidad, design engineer in Lima, Peru, on building the web.', 'A note by Jahat Trinidad, design engineer in Lima, Peru, on designing and building for the web.', 'A note by Jahat Trinidad, design engineer in Lima, Peru, about designing, building and shipping web products.', 'From the notes of Jahat Trinidad, design engineer in Lima, Peru, about designing, building and shipping web products from end to end.'],
  },
  nav: {
    home: 'Home',
    brand: 'Jahat Trinidad',
    navigation: 'Main navigation',
    skipToContent: 'Skip to content',
    links: 'Links',
    work: 'Work',
    experience: 'Experience',
    notes: 'Notes',
    about: 'About',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    // Mobile menu open state: boards 2812:6152 / 2812:5980.
    elsewhere: 'Elsewhere',
    availability: 'Open to an internship, now.',
    language: 'Language',
  },
  home: {
    // Hero copy approved 2026-12-30 (openspec/changes/oxapampa-direction/proposal.md, "Hero copy").
    hero: {
      role: 'Design Engineer · Frontend & Product',
      headline: ['I design products and build them,', 'from first sketch to working code.'],
      promise: 'Nothing gets lost between design and code: it looks right, it works, and it ships sooner.',
      cta: 'See my work',
      projectsLabel: 'Featured projects',
      position: (current, total) => `${current} of ${total}`,
      show: (project) => `Show ${project}`,
      pause: 'Pause the project wall',
      play: 'Play the project wall',
    },
    work: {
      marker: 'Selected work',
      headline: 'Open any of them up.',
      sub: 'The outside is what it does for people. The inside is how I built it.',
      seeAll: (count) => `See all projects · ${count}`,
      open: 'See technical details',
      close: 'Hide technical details',
      opened: (project) => `${project}, opened up`,
      rows: { stack: 'Stack', owned: 'What I owned', decision: 'Key decision' },
    },
    values: {
      marker: 'What you get',
      headline: ['Faster launches.', 'Fewer handoffs.', 'Nothing rebuilt.'],
      sub: 'What your team gets from one person who designs and builds. Each point is proven on a product I shipped.',
      how: 'How I do it',
      rows: [
        { title: 'Ideas into working products, fast.', description: 'I take something from a rough idea to a product people can use — without waiting on a separate designer and developer.', practice: 'A working slice in the first week.', detail: 'A deployable first version early, then small tagged releases on top of it, instead of a long build nobody sees.' },
        { title: 'A bridge between design and engineering.', description: 'I speak both languages: designs your engineers can build, and code your designers recognize as theirs.', practice: 'Small, versioned releases.', detail: 'Interface and performance work ship as small tagged versions, many in a single day, never one big drop.' },
        { title: 'Built to grow, not to be redone.', description: 'I plan for what comes next, so new features plug into what exists instead of starting over.', practice: 'Extend the foundation, never fork it.', detail: 'New features land on the same Worker API, so the first version is never thrown away.' },
      ],
      proof: 'Proof',
      gardenTitle: 'Inspiration Garden',
      gardenDescription: 'A tool for saving the design references, tools, libraries, articles and tutorials I find on the web. Designed, built and launched by me.',
      facts: [
        { figure: '7 days', description: 'first commit to first release' },
        { figure: '1 person', description: 'product, design and code' },
        { figure: '1 week', description: 'from launch to new features' },
      ],
      gardenLink: 'Read how the Garden was built',
      pause: 'Pause the background video',
      play: 'Play the background video',
    },
    firstPlace: {
      marker: 'Challenge for Change · UPC 2026',
      headline: 'First place for a warning that comes in time',
      problem: 'When it rains hard in the hills east of Lima, mud and rocks rush down the ravines onto the homes below. In 2024, Peru’s Ombudsman found that 20 of the 21 priority ravines had no early warning system.',
      proposal: 'Willay, “to give notice” in Quechua, is our answer: sensors in the ravine, a siren, and a plan for what to do next. Six of us, from civil engineering and computing, designed it, built a prototype and won the first edition.',
      place: 'UPC, Lima',
      link: 'Read the post',
      photoAlt: 'Diploma in Spanish from UPC, held in one hand: “Primer Puesto”, first place, Challenge for Change UPC 2026.',
      part: {
        marker: 'My part',
        headline: ['Who does what', 'as the danger grows'],
        text: 'Once a sensor detects a mudslide, people have only minutes. So the plan starts earlier, with the rain, and gives each person a task at each of four levels. Each of us led one part of Willay. Mine was this plan, and the engine that reads the rain and the sensors to set the level.',
        levels: {
          green: { name: 'Green · Watch', when: 'No heavy rain in the forecast', who: 'Neighbour committees check the escape routes.' },
          yellow: { name: 'Yellow · Preparation', when: 'Heavy rain is forecast', who: 'The municipality opens the shelters. The water company gets ready.' },
          orange: { name: 'Orange · Alert', when: 'Heavy rain on soaked ground', who: 'Neighbours leave their homes before the mud comes down. The national alert reaches their phones.' },
          red: { name: 'Red · Response', when: 'The sensors detect the mudslide', who: 'The siren sounds in seconds, even without internet. The water company shuts its intake, to keep mud out of Lima’s water.' },
        },
        builtLabel: 'What else I built',
        built: 'The escape routes, the screens for the emergency services, and a bot that warns neighbours and lets them answer “I’m safe”. It is a prototype: we tested it on a replay of the 2023 floods, with simulated data and messages.',
      },
    },
    experience: {
      marker: 'Experience',
      headline: 'Where I’ve already shown up',
      sub: 'Work, volunteering and what I do beyond class — and what each one left behind.',
    },
    notes: {
      marker: 'Notes',
      headline: 'Notes on building things',
      latest: 'Latest article',
      also: 'Also published',
      inLanguage: { en: 'in English', es: 'in Spanish', pt: 'in Portuguese' },
    },
    about: {
      marker: 'About',
      heading: 'I took things apart. Now I build them.',
      text: 'Curious since I was a kid, I took apart everything to see how it worked inside. Then came graphic design, teaching, and now Software Engineering at UPC.',
      link: 'More about me',
      photosAlt: 'Two photos that join into one: hands forming a heart around a waterfall in the forest.',
    },
    // Markers and non-draft-copy text follow the Home boards 2826:804 and 2826:1855.
  },
  // Work boards 2743:7377, 2764:409 and 2764:916, approved on 2026-12-31.
  work: {
    eyebrow: 'Work · products, tools and experiments',
    headline: 'Things I designed and built, from the first sketch to the live site.',
    sub: 'The featured ones tell the whole story. After them come more projects and small experiments.',
    moreMarker: 'More projects',
    moreHeading: 'Smaller in scope,\nbuilt with the same care.',
    featuredHeading: 'Featured projects',
    solo: 'Solo',
    moreSub: 'Tools, landings and games that are live.',
    experimentsMarker: 'Small experiments',
    experimentsHeading: 'Where I try things out.',
    seeProject: 'See the project',
    live: 'Live',
    code: 'Code',
    moreExperiments: 'More experiments on GitHub',
  },
  // Case study board 2298:2; project-specific prose belongs in content entries.
  caseStudy: {
    allWork: 'All work',
    scrollableTable: (title) => `${title} — scrollable table`,
    nextProjectHeading: 'Next project',
    // The project's `kind` follows it on the hero: "CASE STUDY · PERSONAL PRODUCT".
    eyebrow: 'Case study',
    openProject: 'Open the project',
    source: 'Source on GitHub',
    atAGlance: 'At a glance',
    problemMarker: 'The problem',
    requirements: 'Requirements',
    constraint: 'Constraint',
    featuresMarker: 'What it does',
    howBuilt: 'How it was built',
    decisionsMarker: 'Decisions',
    why: 'Why',
    cost: 'What it cost',
    mistakesMarker: 'What I got wrong',
    growthMarker: 'How it grew',
    insteadOf: (rejected) => `Instead of: ${rejected}`,
  },
  // Notes boards 2744:259, 2767:1399 and 2767:1611, approved on 2026-12-31.
  notes: {
    eyebrow: 'Notes · writing and elsewhere',
    writingHeading: 'Essays and tutorials',
    essay: 'Essay',
    tutorial: 'Tutorial',
    allWriting: 'All writing',
    rssFeed: 'RSS feed',
    headline: 'What I learn while building, written down so it sticks.',
    sub: 'Essays on how I decide, and tutorials you can follow step by step.',
    allNotes: 'All notes',
  },
  // Experience board 2826:989; the "carries over" label is the approved D14 copy.
  experience: {
    carriesOver: 'What carries over to your team',
    inPractice: (what) => `In how I build: ${what}`,
    now: 'now',
    groups: { work: 'Work', volunteering: 'Volunteering', 'beyond-class': 'Beyond class', education: 'Education' },
  },
  // About page (Figma page "Proposed · About", approved 2026-11-27).
  about: {
    eyebrow: 'About · who I am',
    headline: 'I’m Jahat, a design engineer from\u00a0Oxapampa, now in\u00a0Lima, Peru.',
    sub: 'I design and build web products end to end, from the first sketch to the live site.',
    shortMarker: '01 — THE SHORT VERSION',
    shortHeading: 'I design products, then I build them.',
    intro: 'I’m a Software Engineering student at UPC who designs and builds complete products. Before code, I spent three years as a graphic designer, so how a product looks and how it works come from the same person.',
    portraitAlt: 'Jahat Trinidad leaning against a tree in a park, in warm afternoon light.',
    facts: [
      { label: 'Role', value: 'Design engineer · frontend and product' },
      { label: 'Studying', value: 'Software Engineering at UPC, 6th semester' },
      { label: 'Designing since', value: '2019, as a graphic designer' },
      { label: 'Building with', value: 'TypeScript, Vue, React and Astro' },
    ],
    photos: {
      pine: { alt: 'Long green pine needles spreading out from the tip of a branch.', caption: 'Macro of a pine branch.\nI took the photos in this story.' },
      parrot: { alt: 'A parrot with a blue head and a red patch above its beak, looking at the camera.', caption: 'A parrot, up close.' },
      bionutricel: { alt: 'Cover of the Bionutricel brand guide, in Spanish: a drawing of a smiling farmer who holds a jar, with quinoa plants behind.', caption: 'Bionutricel’s brand guide, 2026. I still design for them.' },
      town: { alt: 'The red and green roofs of Oxapampa, with forested mountains and low clouds behind.', caption: 'Oxapampa, from the hill.' },
      choir: { alt: 'Jahat Trinidad singing a solo at a microphone, arms open, with the choir behind.', caption: 'A solo with the UPC Polyphonic Choir.' },
    },
    storyMarker: '02 — HOW I GOT HERE',
    storyHeading: 'I took things apart. Now I build them.',
    storyNote: 'The roles behind this story, with dates and details, are in my experience.',
    seeExperience: 'See my experience',
    whyLabel: 'Why I build',
    why: [
      { label: 'As a kid', text: 'I’ve always been curious. People close to me remember me taking apart everything I could find, just to see how it was made inside. Little by little I understood more, from toys to perfumes, learned to put things back together and started repairing my broken toys.' },
      { label: 'Growing up', text: 'I was always drawn to creative things: music, theater, debate. That, and a love for good design, led me to learn design, audiovisual production and related work.' },
      { label: 'Then, code', text: 'Later I found programming and fell in love with it. It felt almost like a superpower: I could build whatever my imagination came up with. That’s why I went into development. It’s where every passion I’ve had all my life comes together.' },
    ],
    pathLabel: 'The path so far',
    path: [
      { years: '2019–2022', text: 'I started in graphic design. At Bionutricel I built a brand from market research up, then its social media and print materials. In 2022 I also redesigned the identity of Alto Huallaga Radio & TV.', photo: 'bionutricel' },
      { years: '2022–2023', text: 'At the Municipality of Oxapampa I monitored more than 30 cameras, wrote the daily incident reports and ran the security office’s social media as its community manager.', photo: 'town' },
      { years: '2023', text: 'I taught at a secondary school in Madre de Dios. I designed a course that introduced students to web development and content creation, taught programming with VS Code and editing with Photoshop and OpenShot, and coordinated the school’s music activities.' },
      { years: '2024–now', text: 'I started Software Engineering at UPC, in Lima. Since then I design and build web products end to end. Inspiration Garden is one I made on my own: product, design and code.' },
    ],
    quote: 'Brand work taught me systems, teaching taught me to explain, and running community channels taught me to listen to users. I use all three every time I build.',
    workMarker: '03 — HOW I WORK',
    workHeading: 'Small steps, shipped early, written down.',
    principles: [
      { title: 'Design and code in the same hands', text: 'I design a feature and build it myself, so nothing gets lost in a handoff between the two.' },
      { title: 'Something working, early', text: 'I put a rough working version in front of people first, then polish what they actually use.' },
      { title: 'Small releases, decisions written down', text: 'I ship in small, versioned steps and write down why I chose what I did. Some of those notes end up on this site.' },
    ],
    notesLink: 'Read how I decide, in my notes',
    educationMarker: '04 — EDUCATION AND LANGUAGES',
    educationHeading: 'Still learning, in three languages.',
    languagesLabel: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Advanced · EF SET C2' },
      { name: 'Portuguese', level: 'Basic · A2' },
    ],
  },
  // Closing 7 (Figma 2826:1181), approved 2026-12-30.
  contact: {
    marker: 'Contact',
    headline: 'Looking for someone who can design it and build it? Let’s\u00a0talk.',
    availability: 'I’m available now for an internship in frontend or product design engineering, in Lima or remote.',
    copyEmail: 'Copy my email',
    linkedIn: 'LinkedIn',
    cv: 'CV (PDF)',
    or: 'Or',
    composerLabel: 'Your message',
    send: 'Send',
    copied: 'Email copied',
  },
  // Greeting, chips and the conversation script live in chat/script.en.ts (pure, testable under node --test).
  chat: chatEn,
  footer: {
    navigate: 'Navigate',
    elsewhere: 'Elsewhere',
    builtWith: 'Built with Astro · source on GitHub',
    rss: 'RSS',
    copyright: (year) => `© ${year} Jahat Trinidad`,
  },
  projectPage: {
    eyebrow: 'Project',
    howMarker: 'How it works',
    decisionMarker: 'The key decision',
  },
  post: {
    readingTime: (minutes) => `${minutes} min read`,
    inThisPost: 'In this article', showSections: (count) => `Show ${count} ${count === 1 ? 'section' : 'sections'}`, hideSections: 'Hide sections', published: 'First published on dev.to', updated: 'Updated', keepReading: 'Keep reading', copy: 'Copy', copied: 'Copied', code: 'Code', note: 'Note',
  },
  // Labels reused by Work and case-study cards.
  links: {
    description: 'I design and build products, from the first sketch to the live site.',
    availability: 'Open to an internship · Lima, Peru',
    workTitle: 'See my work',
    workSub: (projects, caseStudies) =>
      `${projects} ${projects === 1 ? 'project' : 'projects'} · ${caseStudies} ${caseStudies === 1 ? 'case study' : 'case studies'}`,
    notesTitle: 'Read my notes',
    notesSub: 'Essays and tutorials',
    writeTitle: 'Write to me',
    writeSub: 'A short chat, straight to my inbox',
    cvTitle: 'Download my CV',
    cvSub: 'PDF · English',
    elsewhere: 'Elsewhere',
  },
  notFound: {
    title: 'Page not found',
    description: 'There is no page at this address.',
    eyebrow: 'Error 404 · page not found',
    headline: 'We both looked.\nNothing here.',
    sub: 'The link may be old, or have a typo. These three do work.',
    home: 'Go to the Home',
  },
  common: {
    problem: 'The problem',
    myPart: 'My part',
    whatItDoes: 'What it does',
    teamOf: (size) => (size === 1 ? 'Solo' : `Team of ${size}`),
    newTab: '(opens in a new tab)',
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, es, pt };

/** Every locale, in switch order (EN / ES / PT). */
export const LOCALES: readonly Locale[] = ['en', 'es', 'pt'];

/** Each language's own name, for the switch's accessible labels; never translated. */
export const LOCALE_NAMES: Record<Locale, string> = { en: 'English', es: 'Español', pt: 'Português' };

/** No fallback: every locale has a complete Dictionary, so a missing one is a type error. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Locale-aware, prefix-correct link builder over `astro:i18n`. */
export function localizedPath(locale: Locale, path: string): string {
  return getRelativeLocaleUrl(locale, path);
}

/**
 * Translation group of a page that exists in every locale (Home, Work, Notes,
 * Links), for hreflang alternates and the language switch. `path` is the
 * English (unprefixed) path.
 */
export function localeGroup(path: string): TranslationLink[] {
  return LOCALES.map((lang) => ({ lang, slug: '', path: localizedPath(lang, path) }));
}
