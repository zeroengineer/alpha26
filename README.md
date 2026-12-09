# ALPHA '26 — Built to Become

Single-page event website for **ALPHA '26**, the two-day residential programme by the
Industry Relations Committee of IEEE Malabar Subsection that prepares engineering students for careers and ventures in
the age of AI.

## Stack
- [Astro 5](https://astro.build) — static output, zero JS by default
- Vanilla-TS **islands** (`src/lib/island.ts`) — each section's behaviour is lazy-loaded when it nears the viewport
- [GSAP 3](https://gsap.com) (ScrollTrigger, SplitText) + [Lenis](https://lenis.darkroom.engineering) for motion
- [three.js](https://threejs.org) — the persistent α stage, desktop only (built on the visitor's first interaction; phones never download it)
- Vitest (unit) · Playwright (e2e) · Sharp via `astro:assets` (AVIF/WebP)
- Hosted on **Cloudflare Pages** — build `npm run build`, output `dist`

## Getting started
```sh
nvm use            # Node 22
npm install
npm run dev        # http://localhost:4321
npm test           # unit tests
npm run check      # astro check (types + templates)
npm run e2e        # Playwright (desktop + mobile) against a fresh production build
npm run build      # production build to dist/
```

## Experience
- **α stage** (`src/components/Stage/`): a fixed three.js scene behind the whole page that **opens as the poster**.
  At the hero station it reproduces the Figma composition exactly — the α (GFS Didot outline, extruded chrome with
  pillowed faces) and the crosshair ticks at their measured poster positions
  (`poster-fit.ts`) on plain black — no crowd. The hero's first-paint image is a still rendered from this same scene
  (`scripts/capture-hero.mjs`); once the live scene is built (first interaction, or after 6 s) the still dissolves into
  it in place, pixel-identical, so scrolling is one continuous camera move on the same object: a dolly-zoom from the
  long "poster" lens into the tour, then stations (`stations.ts`, unit-tested) — turned aside for the programme, low
  blueprint view for the pillars, through the bowl for the statement, behind for the team, plan view under the photo
  collage, back to the poster frame for contact. Static poster / α outline for reduced motion, missing WebGL2 or
  software-only GPUs (`?gl=1` forces WebGL). **Desktop only** — see Mobile below.
- **Opening loader → hero** (`src/components/Loader/`): the α outline draws itself exactly where the hero α sits, metal
  rises inside it, the black clears and the chrome α resolves inside the outline as the poster type settles — one
  sequence. Once per session; never for reduced motion.
- **Hero**: caption and the event dates (`site.dates.display`, set in Sora — Switella's stencil digits misread)
  placed as in the poster; on scroll each leaves on its own path — the caption's letters lift away, the date's
  letters scatter along their line — while the camera dollies in.
- **Mobile** (touch devices and viewports ≤ 900px, `lite()` in `src/lib/motion/core.ts`): **no WebGL and no
  three.js download**. The hero poster recedes on scroll and the α outline behind the page drifts, turns and grows
  with the scroll (`src/components/Stage/lite.ts`, one transform-only scrubbed timeline) with a slow CSS "breath".
  Spacing tightens.
- **Layout**: no tidy column — blocks hold different columns and corners, and every `data-speed` element drifts at
  its own speed (`src/lib/motion/parallax.ts`). Text focuses in out of a blur line by line and blurs away as it
  leaves (`src/lib/motion/reveal.ts`).

## Folder layout
```
src/                      the website (below)
public/                   served as-is: fonts, favicon, og image, partner logos, Google verification file
tests/                    vitest unit tests (tests/unit) + Playwright e2e (tests/e2e)
scripts/                  font subsetting, og image and hero capture helpers
marketing/                NOT part of the site, git-ignored, kept locally:
  posters/                  early-bird/ (poster sources + render scripts) and exported speaker posters
  poster-logos/             logo strips used in poster headers/footers
  snaptiqz/                 Snaptiqz banner, mobile banner, title image, ticket background
  mou/                      KMCT x IEEE MSS IRC MOU (PDF + source)
  originals/                photos and logos exactly as supplied (site versions live in src/ and public/)
```

### Inside src/
```
src/
  components/<Section>/   Section.astro (+ island.ts for behaviour)
  content/site.ts         event copy, links and LAUNCH FLAGS
  content/organisers.ts   "The Team" + "The Venue" copy
  content/data/*.json     speakers, sessions, sponsors, collaborators, past events, gallery
  content.config.ts       zod schemas for the JSON collections
  lib/                    island loader, nav builder, motion primitives
  styles/tokens.css       design tokens from the Figma poster
  styles/global.css       fonts, reset, utilities (.metal-text, .display, .section-no …)
  assets/                 brand logos, poster artwork, fonts, gallery + venue photos, speaker photos
public/fonts/             subset woff2 (regenerate with `npm run fonts:subset`)
```

## Launching hidden sections
The dates, the lineup, the schedule, the venue, the collaborators and registration are public. Sponsors are fully built but
**not rendered** (neither the section nor its nav link appears in the HTML) while their flag is off.

1. Open `src/content/site.ts` and flip the flag(s) in `features` to `true`.
2. Fill in the real data under `src/content/data/` (schemas in `src/content.config.ts` will validate it at build).
3. Commit and push — Cloudflare Pages rebuilds.

To preview or test the hidden sections **without** editing the flags, force them on at build time:

```sh
ALPHA_FLAGS=all npm run dev        # or a comma list: ALPHA_FLAGS=speakers,host
npm run build:launched             # production build with every flag on
npm run e2e:launched               # Playwright suite for the launched layout
```

| Flag | Section | Data |
| --- | --- | --- |
| `speakers` (on) | The Lineup (nav: Speakers): announced speakers + "Revealing soon" cards | `data/speakers.json`, `site.lineup.total` |
| `schedule` (on) | The Schedule (nav: Schedule): two-day timetable, one panel per day; same start + end = parallel slot, `kind: "break"` rows dimmed | `data/sessions.json` (24-hour IST; `speakerIds` pull names from speakers.json, `hosts` for anyone else) |
| `host` | The Venue (nav: Venue) | `content/organisers.ts` → `host` |
| `sponsors` | sponsor tiers in Powered Together (nav: Partners) | `data/sponsors.json` |
| `collaborators` (on) | Collaborators, then Partners (entries with a `role`, e.g. "Registration Partner") in Powered Together; the section shows if this or `sponsors` is on | `data/collaborators.json`, logos in `public/partners/` |
| `dates` (on) | dates in JSON-LD + schedule header (the hero always shows them) | `site.dates` |
| `registration` | register CTA in hero + footer | `site.registrationUrl` |

## Revealing a speaker
The lineup always shows `site.lineup.total` (9) cards: announced speakers first, the rest as "Revealing soon".
To announce the next one:

1. Drop their photo in `src/assets/speakers/` (e.g. `jane-doe.jpg`). Photos stay in full colour.
2. Append an entry to `src/content/data/speakers.json`: `id`, `name`, `role`, optional `org`,
   `photo` (`src`, `alt`, optional `position` such as `"50% 30%"` for the 4:5 crop),
   `session` (`kind`: talk | workshop | panel | keynote, `label` e.g. "Industry Talk", `title`, optional `subtitle`)
   and optional `highlights` (chips).
3. Commit and push. One "Revealing soon" card disappears by itself.

## Deployment (Cloudflare Pages)
- **Production (alpha.ieeekerala.org) is served by Railway** (Railpack builds `npm run build` and serves `dist` with Caddy).
  The root `Staticfile` sets `index_fallback: false` so unknown URLs return 404 instead of the homepage.
  `public/_headers` only applies on Cloudflare Pages; `alpha26.pages.dev` is a legacy copy marked `noindex` there.
- SEO lives in `src/layouts/Layout.astro` (title/description from `site.seoTitle`/`site.seoDescription`),
  `src/components/Seo/JsonLd.astro` (Organization + WebSite + Event with offers and performers from speakers.json)
  and `src/pages/llms.txt.ts`; all rebuild from content on each deploy.
- Framework preset: **Astro** · build command `npm run build` · output directory `dist` · Node 22 (`.nvmrc`).
- `public/_headers` sets security headers and immutable caching for `/_astro/*` and `/fonts/*`.
- Update `site.url` in `src/content/site.ts` and `site` in `astro.config.mjs` once the final domain is known
  (canonical URL, Open Graph image, sitemap and JSON-LD all derive from it).
- `public/og.jpg` is generated from the poster with `node scripts/og-image.mjs`.
- If the α layout changes: update `src/components/Stage/poster-fit.ts`, then with `npm run dev` running
  re-render the hero still with `node scripts/capture-hero.mjs` (writes `src/assets/figma/alpha-render.png`).

## Performance
Lighthouse (production build, 2026-11-09): mobile 97 · 100 · 100 · 100 (LCP 2.5 s, TBT 40 ms); desktop 100 · 100 · 100 · 100.
The live scene is built on first interaction in short, yielding steps with async shader compilation.
Techniques: zero-JS-by-default Astro, lazy vanilla-TS islands, dynamic-imported GSAP plugins, AVIF/WebP via
`astro:assets`, subset woff2 fonts with preload, and full reduced-motion paths.

## Design system
Taken from the Figma poster (`Gs5L3nGORbec6ayQffbFqB`): black ground, `#fefefe` ink, `#989898` dim, metallic
text gradient `linear-gradient(180deg, #fefefe 1%, #989898 136%)`, blurred black vignettes, **Sora** for UI/body
(wide-tracked uppercase captions) and **Switella** for display lines. All values live in `src/styles/tokens.css`.

## Fonts & licences
- Sora — SIL OFL 1.1.
- GFS Didot (α outline for the 3D stage) — SIL OFL 1.1 (`src/assets/alpha/OFL-GFSDidot.txt`).
- Switella DEMO — personal-use demo licence; used as-is on the organisers' decision. Obtain the full licence
  from https://typeclassheroes.com before commercial use.
- Placeholder photos — Pexels, see `CREDITS.md`.
