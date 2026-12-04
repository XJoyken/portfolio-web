# Personal portfolio · TSIS 01

Даниел Абдурахманов’s engineering portfolio. Astro builds 21 static documents for the English, Russian and Kazakh homepages, project details, privacy pages and error routes.

## Run locally

Use Node.js 24.3 or newer. The release build was verified with Node 26.8.2. Install from the lockfile and serve the built site on loopback.

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:4321/`. The command builds once and serves the result. Rebuild after editing sources. Use `npm run preview` to serve an existing `dist/`.

## Verify the build

```sh
npm run build
npm run check
npm test
```

`npm run check` includes strict TypeScript and the static regression suite. For browser checks, install the Playwright engines once, then run the suite with the local axe-core script. [Playwright browser installation](https://playwright.dev/docs/browsers#install-browsers)

```sh
npx playwright install chromium firefox webkit
AXE_CORE_PATH="$PWD/node_modules/axe-core/axe.min.js" PLAYWRIGHT_SCREENSHOTS=1 npm run test:browser
npm run test:performance
```

The Lighthouse command needs a local Chrome installation and an environment that supports a loopback server. Record actual browser, accessibility and performance results in the [test plan](docs/TEST_PLAN.md) and [traceability matrix](docs/TRACEABILITY.md). [Lighthouse CLI](https://github.com/GoogleChrome/lighthouse#using-the-node-cli)

## Working tree

| Path | Contents |
|---|---|
| `src/pages/`, `src/layouts/`, `src/components/` | Astro route entry points, the shared page shell and semantic markup. |
| `src/content/`, `src/i18n/` | Typed EN/RU/KK copy, public contacts, project stacks and locale route mapping. |
| `src/styles/`, `src/scripts/`, `public/art/` | Responsive CSS, browser enhancements and original conceptual artwork. |
| `scripts/`, `tests/` | Build integration, loopback preview, asset generation and verification tools. |
| `docs/`, `references/` | [Master brief](docs/MASTER_BRIEF.md), requirements, editable diagrams, decisions and release documentation. |
| `.codex/`, `.agents/` | Project-scoped configuration, role definitions and workflow skills. |
| `evidence/`, `submission/` | Local verification records and hand-in drafts, kept outside Git and the deployable build. |

`npm run build` writes `dist/`. Use the [InfinityFree runbook](docs/DEPLOYMENT.md) to build for an assigned HTTPS origin and upload only its contents. See [environment and capability checks](docs/ENVIRONMENT.md), [architecture](docs/ARCHITECTURE.md) and [outstanding owner actions](docs/HUMAN_ACTIONS.md).
