# Portfolio of Amine Makkes

**[Open the site](https://amine-makkes-portfolio.vercel.app)**, in English or [in French](https://amine-makkes-portfolio.vercel.app/fr/)

Every project starts from disorder and puts it in order. This site shows it with threads: they cross the page, tangle between two sections, and settle into the figure of the next project. A golden one goes from the number in the text to its proof in the figure.

| First screen | A project and its figure |
|---|---|
| ![Threads that settle in front of the name](readme/home.webp) | ![The rows of a stadium drawn with the threads](readme/project.webp) |

| Which tool serves where | A case study |
|---|---|
| ![Tools tied to the projects](readme/tools.webp) | ![The way of a request along the golden thread](readme/study.webp) |

## What it does
- **A figure per project, made of the same 72 threads** (48 on a phone): 39,200 test invoices sorted by a model, the rows of a stadium, the calendar of a car rental agency, the real result of a query, a CV facing an offer
- **Case studies** with the way of a request, what was chosen and what was set aside, the measures and where they come from, and what the project does not do
- **Pictures that pass by themselves**, one at a time. They stop when you point at them, use the keyboard, open one, or press pause
- **A filter by role** that stays in the address, so a link can open the page on `ai` or `devops`
- **English and French**, with one address per page and per language
- **A "Hold still" button** that stops everything that moves by itself, and remembers it
- It can be read without JavaScript, without a graphics card, and on paper

## How it works

```mermaid
flowchart LR
  data[Texts and figures<br/>src/data, English and French] --> astro[Astro 7]
  astro -- HTML and CSS --> page[Page]
  page -- positions of the text --> engine[Engine<br/>src/threads]
  engine -- one curve per thread --> gl[WebGL2]
```

The pages are plain HTML, written at build time by [Astro](https://astro.build). There is no framework in the browser and no server behind.

The engine is written for this site. It measures where the words are once, when the layout changes. Then a figure is one function: *thread number + position along the thread → place on the screen and degree of order*. The colour comes from the order, from red to blue. Between two figures, the engine mixes the two functions and adds the tangle. Everything is drawn in one call to the graphics card.

| Choice | Set aside | Why |
|---|---|---|
| Own WebGL2 engine | A 3D or animation library | One kind of drawing, about 800 lines, nothing else to download |
| Astro, static pages | A framework that runs in the browser | The text is there before any script |
| `mailto:` link and a copy button | A contact form | No third party reads the messages, nothing to protect from spam |
| Texts typed `{ en, fr }` | Two separate pages | A missing translation stops the build |

## Measured
On one laptop (Intel i5-13450HX), with the local preview. Online figures depend on the network.

| | Phone (emulated) | Computer |
|---|---|---|
| Lighthouse, home page: performance, four runs | 94 to 100 | 99 to 100 |
| Accessibility, best practices, SEO | 100 | 100 |
| Largest contentful paint (simulated network) | 1.1 s | 0.3 s |
| Layout shift | 0 | 0 |
| Median frame while scrolling, 120 Hz screen | 8.3 ms, processor slowed 4 times | 8.3 ms |

12 KB of compressed JavaScript per page. No cookie, no tracker, no request to another site.

## Tests
- **73 unit tests** (Vitest): every figure gives a finite point for every thread, the bars are as long as the values they show, the golden thread ends on its proof, both languages give the same figures
- **68 browser tests** (Playwright) on a computer and an emulated phone: every page without a violation of WCAG 2.2 AA found by axe, no broken link, no error under the security policy, 320 to 2560 pixels wide, a lost graphics card, no JavaScript, reduced motion

An automatic tool finds only part of the accessibility problems. No screen reader was tried.

## Run it
Node 22.23.4 or later.

```bash
npm ci
cp .env.example .env   # then write the address for the contact section
npm run dev            # http://localhost:4321
```

| Command | |
|---|---|
| `npm run check` | types |
| `npm test` | unit tests |
| `npm run build` then `npm run preview` | the real site, with its security policy |
| `npx playwright install chromium` then `npm run e2e` | browser tests, after a build |
| `npm run lighthouse` | the four notes, with the preview open and Chrome installed |

## Put it online
Any host of static files works: publish `dist/`. On [Vercel](https://vercel.com), import the repository and set one variable, `CONTACT_EMAIL`. The build stops without it. `vercel.json` holds the security headers; on another host, copy them to its own settings.

`SITE_URL` gives the public address used by the shared links and the site map. Vercel gives its own.

## Make it yours
1. **You:** `src/data/site.ts` (name, job, links), `src/data/path.ts` (studies, jobs, badges), `src/assets/me/`
2. **Your projects:** one file each in `src/data/projects/`, found by itself and sorted by its `order`. The type `Project` in `src/data/types.ts` says what is expected; pictures go in `src/assets/projects/`, 16:10
3. **Your tools:** `src/data/tools.ts`. A tool only appears if a project uses it. Up to 48 links between tools and projects, one thread each on a phone
4. **A new figure:** a file in `src/threads/scenes/` with two functions, `shape` for the threads and `gold` for the golden one, added to `scenes/index.ts`. The project names it in `scene`. The unit tests check it without writing anything

## Limits
- The threads need WebGL2. Without it, the page keeps its words and pictures and drops the figures
- The pictures come from the projects, in the language they were taken in
- Solife AI was my final-year project at VERMEG: a prototype on synthetic invoices and fictitious files, not an official module. The site shows my results; its code is not published
- Tried in Chromium only: Safari, Firefox and a real phone were not tested

## Licence
The code is under the [MIT licence](LICENSE). The portrait, the texts and the pictures of the projects are not: please use your own.

Fonts: [Instrument Sans](https://github.com/Instrument/instrument-sans) and a subset of [Cascadia Code](https://github.com/microsoft/cascadia-code), renamed Thread Mono, both under the SIL Open Font License (texts in `src/assets/fonts/`).
