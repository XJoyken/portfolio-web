# Personal portfolio · TSIS 01

Даниел Абдурахманов’s engineering portfolio. The build generates English, Russian, and Kazakh homepages, four project details per locale, privacy pages, and error documents.

## Run locally

Use Node.js 24.3 or newer. The baseline was checked with Node 26.8.2 and requires no registry packages.

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:4321/`. Use `npm run build` to generate `dist/`, `npm test` for static and component checks, and `npm run preview` to serve an existing build. The preview server binds to loopback.

```sh
npm run build
npm test
npm run test:browser
```

The browser suite needs Playwright and its engines. `npm run check` additionally runs the TypeScript compiler. Install `typescript@6.0.3` with `npm install --no-save --package-lock=false typescript@6.0.3` in a connected environment or set `TYPESCRIPT_MODULE` to the path of an installed compiler entry. Setup, checks and local limitations are in [the test plan](docs/TEST_PLAN.md). An offline file preview prepared for visual inspection is under `evidence/preview/index.html`; its file links and static presentation are adapted for local opening.

## Working tree

| Path | Contents |
|---|---|
| `src/content/` and `src/i18n/` | Typed EN/RU/KK copy, public contacts, project stacks and locale route mapping. |
| `src/components/`, `src/layouts/`, `src/styles/` | Shared escaped HTML templates, semantic layout and responsive styles. |
| `src/scripts/` and `public/art/` | Browser enhancements, neural artwork and original conceptual project illustrations. |
| `scripts/`, `tests/` | Static build and loopback preview, reproducible artwork, Node test suite and Playwright checks. |
| `docs/` and `references/` | [Master brief](docs/MASTER_BRIEF.md), requirements, stories, editable diagrams, decisions, test traceability and release instructions. |
| `evidence/` and `submission/` | Local evidence and draft hand-in artifacts, excluded from the build and Git. |

The verified build uses Node to produce the release locally. The optional Astro pages use the same static route map, renderer and assets. npm access was unavailable in this session. To evaluate the real Astro builder on a connected machine, run `npm install --no-save --package-lock=false astro@7.4.14` and `npm run build:astro`. It writes `dist-astro/`. Verify that output with `PORTFOLIO_DIST_DIR=dist-astro npm test` before using it for release. Built-in browser APIs provide the implemented motion. [Environment](docs/ENVIRONMENT.md) · [Architecture](docs/ARCHITECTURE.md)

The sandbox reserves `.git`, so this workspace has actual commits under separate Git metadata. For example:

```sh
git --git-dir=.portfolio-git --work-tree=. log --oneline --decorate
```

The source bundle can be cloned into a fresh standard Git working tree. Use the [deployment instructions](docs/DEPLOYMENT.md) for InfinityFree and the [human actions](docs/HUMAN_ACTIONS.md) for the owner and submission gates.
