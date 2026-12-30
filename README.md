<p align="center">
  <img src=".github/banner.svg" alt="Luis Hernández. I build the systems I operate." width="100%">
</p>

<p align="center">
  <a href="https://github.com/LittlePitza/portfolio/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/LittlePitza/portfolio/ci.yml?branch=main&style=flat-square&labelColor=141414&color=1FA37A&label=CI"></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-141414?style=flat-square&labelColor=141414&color=ECECE9">
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-141414?style=flat-square&labelColor=141414&color=2757FF">
  <img alt="GSAP" src="https://img.shields.io/badge/motion-GSAP-141414?style=flat-square&labelColor=141414&color=F04010">
  <img alt="Languages" src="https://img.shields.io/badge/languages-EN%20%2F%20ES-141414?style=flat-square&labelColor=141414&color=8B3DFF">
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/code-MIT-141414?style=flat-square&labelColor=141414&color=0FA3B1"></a>
</p>

<h3 align="center"><a href="https://lhernandez.dev">lhernandez.dev</a></h3>
<p align="center">Full-stack developer in Querétaro, Mexico.<br>Selected projects, technical capabilities and professional experience.</p>

<br>

## The idea

Most portfolio sites show screenshots and let you guess. This one treats every
project like a technical sheet: role, stack, launch date and the figures that
can be checked, with context about the problem, implementation and outcome.

Each one is also a machine you can turn and take apart: a console of tasks, a
scale that sets a price, a tape recorder that writes the minutes. Whoever built
them is there too, in the same clay. Underneath it is a static, typed, bilingual
Next.js app with pre-rendered pages and no runtime data layer.

<br>

## What is inside

- **The selector.** Home is six names and one stage. Pointing at a name, or reaching it
  with the keyboard, brings its machine and floods the screen with its colour; pressing it
  opens the project. On a phone the machines are a row to swipe.
- **Project pages.** The machine at full size, the figures, the technical text, and the
  machine coming apart with the scroll, with a legend for its parts. The other five projects
  are always one press away.
- **Luis.** One 3D figure for the whole site. His eyes and head follow the pointer, he blinks,
  and on About the top of his head springs up and what he has in it comes out, each object with
  a story. Between pages he pushes his block.
- **Two languages.** `/en` and `/es`, chosen at the edge from a cookie or the browser. Every
  content string is typed as `Localized<T>`; a missing translation fails the build.
- **It holds up.** Every project is a link in the server's HTML, reachable without JavaScript,
  by keyboard and by touch. With reduced motion the pictures stay still and pages change at once.

<br>

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16, App Router, React 19 | Static generation for every route, server components by default |
| Language | TypeScript, strict | The content model is typed; the compiler proofreads both languages |
| Styling | Tailwind v4 with `@theme static` tokens | Colours, type scale, spacing, easing and durations are declared once in `globals.css` |
| Motion | CSS, canvas frames, view transitions; GSAP for the page curtain | Native scroll everywhere; tokens mirrored in `src/lib/motion.ts` |
| 3D | Blender from Python, shipped as WebP | A render's detail with no WebGL, the same on every device |
| Type | Archivo with a variable width, Geist | One for names and headings, one for reading |
| Hosting | Vercel | Preview per branch, zero config for the App Router |

<br>

## Architecture

```
src/
├── app/[locale]/        (site): home, about, contact, work, work/[slug] · [...rest] and not-found: the 404 · card.png
├── components/
│   ├── site/            SiteShell, SiteNav, LocaleSwitch, ContactBlock, NotFoundScreen
│   ├── home/            Selector, Hello
│   ├── work/            CaseStudy, ProjectDock, items
│   ├── machine/         Model, ModelTurn, ModelApart, machines
│   ├── character/       Portrait, InsideHead, Walker
│   ├── chrome/          Curtain, TabTitle, UpdateWatcher
│   └── ui/              EnterOnView, MetaList, Mark
├── content/             projects.ts, profile.ts, head.ts, site.ts
├── i18n/                config, dictionaries/en, dictionaries/es
├── lib/                 motion, navigation, metadata, colour, build and version
└── proxy.ts             edge redirect to /en or /es
scripts/
├── models/              the machines and Luis, modelled in Python and rendered with Blender
└── cv/                  both résumés, from one JSON file
```

Server components resolve one language and pass plain strings down. Client components own
motion and nothing else. The full walkthrough is in [docs/architecture.md](docs/architecture.md).

<br>

## Running it

Requires Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with Turbopack |
| `npm run check` | ESLint and a typecheck that regenerates route types first |
| `npm run build` | Production build with pre-rendered localized pages |
| `npm start` | Serve the production build |

<br>

## Editing content

- **A project** is one object in `src/content/projects.ts`, plus its machine: a
  description and three named parts in `src/components/machine/machines.ts`, and its
  pictures in `public/models/<slug>`, rendered by `scripts/models`. It then appears on Home,
  in `/work`, on its own page and in the sitemap.
- **Facts, capabilities, process and experience** live in
  `src/content/profile.ts`.
- **UI strings** live in `src/i18n/dictionaries/`. The Spanish file is typed
  against the English one.
- **Identity** (name, email, links, résumé paths) lives in
  `src/content/site.ts`.

### Résumés

The Spanish and English PDFs in `public/cv/` are generated from
`scripts/cv/cv.json`. After editing the content, rebuild both versions:

```bash
python -m pip install -r scripts/cv/requirements.txt
python scripts/cv/build_cv.py
```

The generator uses Georgia fonts from Windows. On other systems, supply
`--fonts /path/to/fonts` with four TTF files under Georgia's names; Gelasio has
the same metrics. It checks the two-page
limit; visually review both PDFs after each content change.

<br>

## Design notes

Colour does the work: each project has one, and it takes the whole screen when it is its
turn. Everything around it is paper, ink and one orange, plus a sky blue that belongs to Luis.
Names change width and weight instead of fading, so the six can always be read.

All the data on the machines is invented. The decisions, in Spanish, are in
[docs/04-propuestas.md](docs/04-propuestas.md) and
[docs/05-personaje.md](docs/05-personaje.md).

<br>

<p align="center">
  <sub>Code under MIT. Content, résumés and illustrations are personal material. Built by <a href="https://github.com/LittlePitza">Luis Hernández</a>.</sub>
</p>
