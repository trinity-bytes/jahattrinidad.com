# Independent code review — jahattrinidad.com (second opinion)

Repository: /mnt/files/Projects/portfolio (Astro, `output: 'static'`), branch `develop`, HEAD `03fefcf`.

You are giving a SECOND, independent review of this codebase. A first audit already ran on
2026-12-04 and its fixes are committed (44d19ba..03fefcf). Read `odd/tasks/code-audit-fixes.md`
first: it lists what was fixed, and what was deliberately DROPPED after measuring (S4, S5, S6,
responsive cover widths, moving the `en` dictionary). Do not re-propose a dropped item unless you
bring new evidence that the measurement in its Log entry missed; if you do, say exactly what it missed.

Also read `CLAUDE.md` at the repository root: it states project rules (single content call site,
forbidden libraries, i18n, `light-dark()` + `color-scheme`, link arrows, Figma is the source of
design). A finding that would break one of those rules is not a valid recommendation.

The owner's original request (Spanish, verbatim): "audita el codigo del proyecto. busca cuellos de
botella. codigo espaguetti. mejoras de patrones y limpieza de basura innecesaria. pon especial
atencion a cosas relacionadas al renerizado y animaciones para prevenir mas errores como el que
arreglamos hace poco." (The recent bug was a mobile hero flicker: raster tiles flickering during
the hero intro, fixed with native scroll timelines instead of per-frame main-thread style writes.)

## Rules

- READ-ONLY. Do not edit, create, delete, format, commit, or install anything in the repository.
  Do not run `npm install`. You may run `npm run build` or `npm run check` only if you need
  evidence, and only if `node_modules` already exists; say so in the report if you did.
- Every finding needs evidence: `path:line` and the concrete mechanism (what runs, when, how often,
  what it costs or breaks). No generic advice ("consider memoizing", "add tests") without a
  concrete failure scenario in THIS code.
- Rank by real impact for a visitor (jank, flicker, wasted bytes, broken behavior) or for the
  maintainer (code that will cause the next bug). Mark each finding: severity (high / medium /
  low), confidence (confirmed / likely / speculative), and effort (S / M / L).
- Prefer fewer, solid findings over a long list. Max ~15 findings.
- For each finding give a short concrete fix direction, and say how to verify it (a measurement
  or a check), in the spirit of the Log of the first audit.

## Output

Write your report as Markdown to the file named in your focus section below, then reply only
with that file path. Report language: English.

Report layout:
1. Summary (3-5 lines).
2. Findings table: ID, title, severity, confidence, effort, path:line.
3. One section per finding: evidence, mechanism, failure scenario, fix direction, how to verify.
4. "Checked and fine": things you inspected and found OK (short list), so the owner knows coverage.
