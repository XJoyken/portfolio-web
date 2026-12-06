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

`npm run check` includes strict TypeScript and the static regression suite. For browser checks, install the Playwright engines once, then run the suite with the locked local axe-core script. [Playwright browser installation](https://playwright.dev/docs/browsers#install-browsers)

```sh
npx playwright install chromium firefox webkit
PLAYWRIGHT_SCREENSHOTS=1 npm run test:browser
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

## License and third-party notices

The project's own source code and original conceptual SVG illustrations are licensed under the [MIT License](LICENSE). Pinned third-party dependencies and their exact licenses are listed in [docs/THIRD_PARTY_LICENSES.md](docs/THIRD_PARTY_LICENSES.md) and bundled runtime notices are emitted into `dist/assets/third-party-licenses.txt`.

## Final submission reproducibility

The deployed application source is `5dc72cf64eb7b44a3dcc44c3f9aa67e703b87d45`; the owner-identified local hosting configuration was preserved at `6fe7510178c5cbadb56920a6574eb24511bf354e`. Later documentation and submission-preparation commits update reports, licenses, Lighthouse retests and packaging without altering the deployed application output. The source archive includes a Git bundle and a curated evidence collection outside Git; see `evidence/MANIFEST.md` in the archive.

After building, copy `deployment/infinityfree/.htaccess` into `dist/.htaccess` because a build can clear `dist/`. Upload the contents of `dist/`, including that hidden file, into InfinityFree `htdocs/`. The remote file was not independently retrieved for byte comparison. See `docs/DEPLOYMENT.md` for the exact two-revision procedure. A clean-checkout build, tests and configuration retrieval are recorded in `evidence/clean-checkout/RESULTS.md`. PDF generation scripts require macOS PDFKit, Arial Unicode and a Playwright browser in addition to npm dependencies.
