# Test plan and observed results

Build the production files before testing.

```sh
npm ci
npm run build
npm test
```

The Node suite inspects the HTML and assets Astro generated in `dist/`, exercises the preview request handler in-process, and covers motion setup and fallback against controlled interfaces. The final production regression recorded **25 passing cases** on Node 26.8.2, including the disclosure focus, neural morphing and project transition contracts. The request-handler fixtures run without a listening socket.

The separate `npm run check` command includes strict TypeScript validation. TypeScript 6.0.3 passed on twelve source files. `PORTFOLIO_DIST_DIR` can point to another frozen static tree for a separate run.

## Browser procedure

The Playwright suite intercepts requests to a test-only origin and feeds them through the same preview handler. It covers route and locale round trips, viewport and text overflow, keyboard focus, WebGL2 draw activity and controls, graphics failure, JavaScript-disabled navigation, and runtime network and console errors. Chromium, Firefox and WebKit run with the browser sandbox enabled.

The suite loads the pinned local axe package by default. `AXE_CORE_PATH` can override that script. Set `PLAYWRIGHT_SCREENSHOTS=1` to save Chromium captures under `evidence/screenshots/browser/`. Set `PLAYWRIGHT_SCREENSHOT_DIR` to retain a separate iteration’s captures. `PLAYWRIGHT_MODULE` can point at an existing Playwright ESM entry for comparison with the locked version.

```sh
npx playwright install
PLAYWRIGHT_SCREENSHOTS=1 npm run test:browser
```

In the managed subagent shell, the installed Playwright `1.65.0-alpha-2026-10-30` could not launch any engine. The lead ran the baseline with browser permissions. Chromium 157.0.8103.15, Firefox 158.0 and WebKit 27.2 reached navigation. The six-width matrix passed in all three. The baseline logged 11 passes, seven failed test groups, three skipped axe groups and three consequently failed browser parent groups. The failed checks exposed assumptions about URL serialization, focus paint timing, macOS WebKit keyboard link navigation and lazy image loading. Baseline and launch logs are in `evidence/test-results/`. The baseline also produced 24 Chromium captures in `evidence/screenshots/browser-baseline/`.

The first Astro run had 17 passing groups and four failed assertions, with seven failures including browser parent groups. Axe reported a serious label-content-name mismatch for the three visible language codes. The language links now include their visible codes in their accessible names. The first locked WebKit run then exposed a separate menu defect. A pointer click cleared the summary focus without a related target, so the menu hid the link before WebKit activated it. A diagnostic event trace confirmed that the click reached the body. The final version retains the link through activation, then closes the disclosure and moves focus to the destination. The desktop and narrow screenshots showed readable EN, RU and KK characters. The separate WebGL2 screenshot showed the active graph and localized pause control. See `evidence/test-results/browser-first-astro.txt` and `evidence/screenshots/browser-first-astro/`.

The final locked Playwright run recorded **24 passes, 0 failures, 0 skipped**. Chromium 159.0.8154.6, Firefox 159.0 and WebKit 27.2 each passed the interaction, responsive, axe and resilience groups. A separate Chromium probe confirmed a 0.55 s shared-image and title transition. The final log is `evidence/test-results/browser-final.txt`. The 31 local captures are under `evidence/screenshots/browser-final/`.

## Test inventory

| ID | Local static or synthetic result | Browser, host or human coverage |
| --- | --- | --- |
| T01 | PASS. Approved English introduction, h1 and section targets. | PASS. Rendered in each Playwright engine. |
| T02 | PASS. Two education entries and six subjects per locale. | Complete source text checked. |
| T03 | PASS. Twelve detail pages, matching summaries, stacks, back and next links. | PASS. Locale-preserving transitions, direct links, refresh and history. |
| T04 | PASS. Six groups and exactly thirteen approved primary technologies. | Complete source text checked. |
| T05 | PASS. Equivalent route and active locale for all 21 documents. | PASS. Hash retention and detail route equivalence. |
| T06 | PASS. Exact titles and descriptions, lang, hreflang, UTF-8 and Kazakh code points. | PASS. Visual review of EN, RU and KK at 390 and 1440 CSS px. |
| T07 | PASS. Every internal anchor resolves in the generated tree. | PASS. Playwright followed the header project anchor and retained it on locale switch. |
| T08 | PASS. Labeled native disclosure and actual destination links. | PASS. Escape, focus leaving the menu, link activation and destination focus in all three engines. |
| T09 | PASS. No horizontal overflow or clipped text in the measured elements. | PASS. 18 primary routes at 320, 390, 768, 1024, 1440 and 1920 CSS px across three engines. |
| T10 | PASS. Localized skip link and focusable main target in all pages. | PASS. All engines reached the visible skip link with the keyboard and activated the main anchor. |
| T11 | PASS. Sampled text and control contrast, project image alternatives and decorative fallback. | PASS. Zero critical or serious axe issues in 21 documents per engine after the label fix. |
| T12 | PASS. Motion source setup and fallback contracts under a controlled DOM. | PASS. Desktop WebGL2 pause, resume and reduced-motion override with actual draw counters. Compact touch layouts retained the SVG, deferred GSAP until scroll and downloaded no WebGL module. |
| T13 | PASS. Direct preview paths, 404 locale bodies and normalized redirect. | PASS. JavaScript-disabled reading, history and forced no-WebGL SVG. |
| T14 | PASS. Exact allowlisted contact links, approved privacy and no form. | Form submission is N/A. |
| T15 | PASS. Locked Chromium 159.0.8154.6, Firefox 159.0 and WebKit 27.2. | See the actual browser logs for per-engine assertions. |
| T16 | PASS. Built asset references resolve and deployable tree contains no private material. | PASS. Final Astro run found no runtime errors, missing assets, external requests, cookies or local/session storage. |
| T17 | PASS. Actual desktop WebGL2 draw activity stopped offscreen. | PASS locally. Three final-build mobile Lighthouse runs (with Lenis and header control) achieved median **100** performance, **100** accessibility, **LCP 1351 ms**, **CLS 0** (`evidence/test-results/lighthouse-final-5dc72cf.txt`). |
| T18 | Hosted check is not a local static result. | PASS for recorded production scope: HTTPS, 301 after provider verification, localized homes and representative project routes, and custom HTTP 404. See `evidence/launch/hosting-retest/results.json`; remote configuration bytes not retrieved. |
| T19 | Human testing is not a local static result. | PASS: Alexandr tested `https://xjoyken.xo.je/` on 2026-12-06 ~13:10 Asia/Almaty on desktop (Windows/Firefox) and mobile (Xiaomi/Google Chrome) with zero reported defects. |
| T20 | PASS. Locale shape, pinned integrity-locked dependencies and escaping. | npm audit reported zero known findings at audit time. See the release manifest for commit, archive verification and rollback. |
| T21 | PASS. Approved competition participation, hobbies and career direction in each home. | Complete source text checked. |

## Recorded iteration

The first static run was 18/19. T06 counted titles across all locales and exposed shared strings when mandatory proper names were identical. The test was corrected to compare exact localized metadata and require uniqueness within each locale. The MVP retest was 19/19. The integrated site also added localized context to project titles and differentiated the Kazakh homepage title. The motion-integrated suite verified the updated metadata and passed 22/22. Exact logs are under `evidence/test-results/`.

The first Astro Lighthouse run scored 76 on mobile with 1210 ms total blocking time. The desktop WebGL2 scene remains enabled, while compact and coarse-pointer pages keep the light SVG hero and defer GSAP editorial motion until scrolling. After this optimization, the repeatable three-run mobile lab reached 100/100 (`evidence/test-results/lighthouse-final.txt`), and a fresh three-run mobile Lighthouse retest on the **final build including Lenis 1.3.30 and the header motion button** confirmed median **100 performance, 100 accessibility, LCP 1351 ms and CLS 0** (`evidence/test-results/lighthouse-final-5dc72cf.txt`).

## Manual visitor test

Alexandr independently tested the live production website (`https://xjoyken.xo.je/`) on **6 December 2026 at ~13:10 Asia/Almaty** across both desktop (**Windows PC / Firefox**) and mobile (**Xiaomi smartphone / Google Chrome**). He checked the homepage, all three languages, project detail pages, motion control, navigation and readability, reporting *"Все супер!"* and confirming *"Ничего такого не было замечено"* (no defects found). See `evidence/manual-testing/alexandr-owner-report.md`.

## Motion overhaul production verification

Built and froze the baseline at `portfolio-before-motion-overhaul`. The two review cycles used frozen loopback production builds, actual wheel and touch, WebM recordings, and sequential frames. The first cycle identified weak network contrast, a long pause before Education, masks that opened too quickly, and weak header continuity. The second reviewed the corresponding refinements in Chrome and the route effects in Firefox and WebKit. A final coordinate-based touch retest preserved Projects through Back, menu, Escape and the RU-to-KK switch. Coordinate input avoided the automation-side scroll incurred by Playwright sticky-header locators. A separate real click and Back matrix verified 2,513 px before and after traversal in Chromium, Firefox and WebKit, with and without the Projects fragment.

The final build passed 25 Node tests and 24 Playwright checks. Chromium 159.0.8154.6, Firefox 159.0 and Playwright WebKit 27.2 each passed the existing verification groups. The opening progression reaches its midpoint and reverses in the graphics-backed browser tests. The new locale assertion checks a manually reached section. The full matrix continues to cover the EN, RU and KK layouts at six widths from 320 to 1920 px, scoped axe, no-script links and missing graphics. The installed Safari application's remote automation was disabled. The local browser engine result records WebKit. [Motion design](MOTION_DESIGN.md)

Chrome 158.0.8127.108 recorded the same real scroll workload in the motion-overhaul comparison builds (median frame interval 16.7 ms at 1440×900 and 390×844, zero tasks >50 ms). The subsequent final-build mobile Lighthouse retest (with Lenis 1.3.30) confirmed median 100 performance, 100 accessibility, LCP 1351 ms and CLS 0 (`evidence/test-results/lighthouse-final-5dc72cf.txt`).
