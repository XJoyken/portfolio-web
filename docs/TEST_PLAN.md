# Test plan and observed results

Build the production files before testing.

```sh
npm ci
npm run build
npm test
```

The Node suite inspects the real HTML and assets in `dist/`, exercises the preview request handler in-process, and runs the built motion lifecycle against controlled DOM and Canvas interfaces. The first motion-integrated run recorded 22 passing cases. The release regression recorded **24 passing cases** on Node 26.8.2, including the disclosure focus and project transition event contracts. The request-handler tests do not bind a listening socket.

The separate `npm run check` command includes strict TypeScript validation. TypeScript 6.0.3 passed on twelve source files. Use a locally installed `typescript` package or set `TYPESCRIPT_MODULE` to an installed compiler module. `PORTFOLIO_DIST_DIR=dist-astro npm test` applies the same suite to an Astro build after its dependencies and output are available.

## Browser procedure

The Playwright suite intercepts requests to a test-only origin and feeds them through the same preview handler. It covers route and locale round trips, viewport and text overflow, real focus, motion controls, Canvas failure, JavaScript-disabled navigation, and runtime network and console errors. It attempts Chromium, Firefox and WebKit with the current browser sandbox enabled.

Use a project-resolvable Playwright installation or set `PLAYWRIGHT_MODULE` to its installed ESM entry. To include axe, set `AXE_CORE_PATH` to an installed `axe.min.js`. Set `PLAYWRIGHT_SCREENSHOTS=1` to save the Chromium captures under `evidence/screenshots/browser/`.

```sh
PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs \
AXE_CORE_PATH=/path/to/axe-core/axe.min.js \
PLAYWRIGHT_SCREENSHOTS=1 npm run test:browser
```

For the managed run, the installed Playwright version was `1.65.0-alpha-2026-10-30`. All three engines failed during launch. Chromium exited with SIGTRAP and permission errors, Firefox with SIGABRT, and WebKit with an abort trap and exit code 134. The launch log is `evidence/test-results/browser-engines.txt`. Browser assertions and Playwright screenshots in that run are **NOT RUN**.

## Test inventory

| ID | Local static or synthetic result | Browser, host or human coverage |
| --- | --- | --- |
| T01 | PASS. Approved English introduction, h1 and section targets. | Rendered visibility in Playwright not run. |
| T02 | PASS. Two education entries and six subjects per locale. | Complete source text checked. |
| T03 | PASS. Twelve detail pages, matching summaries, stacks, back and next links. | Interactive route checks not run. |
| T04 | PASS. Six groups and exactly thirteen approved primary technologies. | Complete source text checked. |
| T05 | PASS. Equivalent route and active locale for all 21 documents. | Hash retention and round trip not run in Playwright. |
| T06 | PASS. Exact titles and descriptions, lang, hreflang, UTF-8 and Kazakh code points. | Rendered glyph coverage requires visual checks. |
| T07 | PASS. Every internal anchor resolves in the generated tree. | Browser navigation not run in Playwright. |
| T08 | PASS. Labeled native disclosure and actual destination links. | Narrow-menu focus, Escape and click behavior not run in Playwright. |
| T09 | NOT RUN by Playwright. | Check all primary routes at 320, 390, 768, 1024, 1440 and 1920 CSS px, including the longest labels. |
| T10 | PASS. Localized skip link and focusable main target in all pages. | Keyboard sequence and computed focus indication not run in Playwright. |
| T11 | PASS. Sampled authored text and control contrast, project image alternatives and decorative fallback. | Axe and rendered accessibility sweep not run. |
| T12 | PASS. Built-code lifecycle in synthetic DOM, reduced preference, pause and resume. | Real browser animation and visibility not run in Playwright. |
| T13 | PASS. Direct preview paths, 404 locale bodies, redirect and Canvas fallback in synthetic DOM. | JavaScript-disabled browser reading, refresh and history not run in Playwright. |
| T14 | PASS. Exact allowlisted contact links, approved privacy and no form. | Form submission is N/A. |
| T15 | BLOCKED. Browser processes terminate before navigation. | Confirm alternate browser results against their own logs. |
| T16 | PASS. Built asset references resolve and deployable tree contains no private material. | Console, missing requests, cookies and browser storage not run in Playwright. |
| T17 | PASS. Synthetic motion scheduler cancels frames offscreen and while hidden. | NOT RUN. LCP, CLS and Lighthouse mobile performance still need browser lab measurement. |
| T18 | NOT RUN. Hosting pending. | Run smoke checks with the final HTTPS URL and capture actual dates and evidence. |
| T19 | NOT RUN. Separate human participant required. | Record consented observations on the manual tasks below. |
| T20 | PASS. Locale shape, locking and escaping sampled. | See the release manifest for commit, archive verification and rollback. |
| T21 | PASS. Approved competition participation, hobbies and career direction in each home. | Complete source text checked. |

## Recorded iteration

The first static run was 18/19. T06 counted titles across all locales and exposed shared strings when mandatory proper names were identical. The test was corrected to compare exact localized metadata and require uniqueness within each locale. The MVP retest was 19/19. The integrated site also added localized context to project titles and differentiated the Kazakh homepage title. The motion-integrated suite verified the updated metadata and passed 22/22. Exact logs are under `evidence/test-results/`.

## Manual visitor test

Ask one participant to locate a subject, follow a project detail link, switch the detail to another language, return to all projects, and locate privacy. On a narrow viewport, ask them to navigate with the menu. With motion enabled, ask them to find and use the pause control. Record their environment, route, observed result and actual feedback. Obtain consent before saving identifiable details. Keep this test pending until someone separate has performed it.
