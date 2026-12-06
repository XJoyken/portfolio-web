# Acceptance and evidence traceability

These results cover the local Astro candidate and the focused hosted and owner-reported participant checks. The hosted provider challenge and participant details are limited as stated below. [Acceptance criteria](USER_STORIES.md) · [Test procedure](TEST_PLAN.md) · [Final browser log](../evidence/test-results/browser-final.txt) · [Mobile lab log](../evidence/test-results/lighthouse-final.txt)

| AC | Requirements | Tests | Observed acceptance |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02, FR-07 | T01, T02, T21 | PASS · approved home content in all locales |
| AC-02 | FR-03, FR-05 | T02, T04 | PASS · six courses and thirteen technologies |
| AC-03 | FR-04, FR-05, FR-10 | T03, T13 | PASS · built and browser-rendered localized project pages |
| AC-04 | FR-09, NFR-02 | T05, T06 | PASS · route equivalence, home hash retention and metadata |
| AC-05 | FR-10, NFR-01, NFR-03 | T08, T09, T10 | PASS · six widths, visible keyboard focus and mobile link activation |
| AC-06 | FR-11, NFR-03 | T12 | PASS locally · header control pauses ambient WebGL motion while scroll-driven motion continues; compact SVG and reduced motion fallback |
| AC-07 | FR-08, NFR-04 | T14, T16 | PASS · approved contacts, privacy and local app resources |
| AC-08 | FR-11, NFR-08 | T13, T15 | PARTIAL · JavaScript-off reading and navigation pass locally; a fresh InfinityFree visit may be blocked by its JavaScript-dependent challenge. Graphics fallback and history tested locally |
| AC-09 | FR-04 | T03, T13 | PASS · twelve detail documents, four slugs, artwork and valid back/next routes |
| AC-10 | FR-06, FR-07 | T21 | PASS · approved participation, hobbies and career direction |
| AC-11 | FR-09, NFR-07 | T06, T20 | PASS locally · type parity, metadata, code points and visual sample |
| AC-12 | FR-10, NFR-02 | T07, T08, T10, T13 | PASS · anchors, focus restoration and no-JS links in all three engines |
| AC-13 | NFR-03 | T10, T11 | PASS for measured scope · visible skip focus, sampled contrast and zero serious or critical axe violations |
| AC-14 | NFR-04, NFR-05 | T14, T16, T20 | PASS locally · safe copy and allowed links, no external requests or browser storage |
| AC-15 | NFR-06 | T12, T17 | PARTIAL for final release · earlier local lab met performance, LCP and CLS targets and checked offscreen drawing, but predates Lenis; final-release performance compliance is not established |
| AC-16 | NFR-05, NFR-07 | T16, T20 | PASS locally · pinned Astro build, strict TypeScript and current dependency audit; current candidate archive verified separately |
| AC-17 | NFR-05, NFR-08 | T18, T20 | PASS for focused production scope · HTTPS, HTTP 301, direct routes and custom 404 verified; owner-identified local configuration preserved; remote bytes unverified |
| AC-18 | NFR-08 | T13, T15 | PASS locally · Chromium, Firefox and WebKit |
| AC-19 | NFR-02 | T19 | PASS as owner-reported independent test · Alexandr, Windows/Firefox and mobile access; mobile device/browser and test time unrecorded |

| Test | Verification | Observed test result |
| --- | --- | --- |
| T01 | EN home title, approved intro and headings | PASS · static output and three engines |
| T02 | Education and all six subjects in EN/RU/KK | PASS · exact approved sources |
| T03 | Four summaries and twelve localized detail pages | PASS · links, content, direct loading and history |
| T04 | Exactly thirteen primary technologies and correct grouping | PASS · static output |
| T05 | Locale round trips and supported home hash retention | PASS · all equivalents and rendered path/hash behavior |
| T06 | Metadata, lang, hreflang and glyph rendering | PASS · exact tags and desktop/mobile visual samples in EN/RU/KK |
| T07 | Desktop navigation and anchor targets | PASS · anchor graph and browser activation |
| T08 | Mobile disclosure, Escape, link click and focus | PASS · including corrected WebKit link activation |
| T09 | Layout at 320, 390, 768, 1024, 1440 and 1920 CSS px | PASS · 18 primary routes per width in three engines |
| T10 | Tab sequence, visible focus and skip link | PASS · rendered keyboard assertions |
| T11 | axe, sampled contrast, semantics and graphics | PASS · 21 documents per engine scanned for serious and critical issues |
| T12 | WebGL2 pause/resume, reduced motion and compact fallback | PASS locally · localized header labels, keyboard activation, draw counters, paused scroll updates, reduced motion and deferred mobile assets |
| T13 | JS disabled, graphics failure, direct routes, refresh and history | PASS · native nav, localized 404 handler and SVG fallback |
| T14 | Exact public contacts, privacy and forms | PASS · approved targets and privacy. Form submission N/A. |
| T15 | Chromium, Firefox and WebKit | PASS · locked Playwright engines |
| T16 | Built assets, console, network and storage | PASS · no missing assets, errors, remote requests or site storage |
| T17 | Lighthouse mobile lab and offscreen frame scheduling | Historical local PASS · three mobile lab runs and offscreen draw counters predate Lenis; final-release performance was not established by those runs |
| T18 | Hosted HTTPS, redirects and smoke tests | PASS for focused scope · HTTP 301, EN/RU/KK routes, representative projects and custom 404 status 404; RU/KK missing routes show the English error page |
| T19 | Manual test by independent participant | PASS as owner-reported independent test · see `evidence/manual-testing/alexandr-owner-report.md` |
| T20 | Type/parity, pinned lock, audit, source and archive integrity | PASS · strict TypeScript, npm audit, clean build and archive comparison |
| T21 | Approved participation, hobbies and future direction | PASS · all locales |

## Motion overhaul evidence

| Acceptance | Production result | Private evidence |
| --- | --- | --- |
| AC-03, AC-04, AC-05, AC-09, AC-13, AC-14 | The scope remains 21 HTML documents and all four project detail paths per locale. Keyboard disclosure, 320–1920 px overflow, scoped accessibility and same-origin assets passed. | `evidence/motion-overhaul/after/final/browser.log` and `matrix/` |
| AC-06, AC-08, AC-12, AC-15, AC-18 | The scene morphs and reverses. Pause, compact SVG, reduced motion, and graphics/JS fallback retain readable content. Project routing uses native snapshots or the entry wipe. | `evidence/motion-overhaul/after/cycle-2/`, `after/final/routes.json`, and `performance.json` |
| AC-16 | Type check, static build, archive comparison and clean source rebuild are recorded for the overhaul. | `evidence/motion-overhaul/after/final/` and `submission/SHA256SUMS.txt` |
| AC-17, AC-19 | Historical snapshot: the public URL and participant test were pending at that time. Two independent AI critiques are local evidence, at a time when owner approval had not yet been recorded; the owner later approved the release. | `evidence/motion-overhaul/after/cycle-1/independent/REVIEW.md` and `after/cycle-2/independent/REVIEW.md` |

## Approved release candidate 5dc72cf

The header motion control and its paused scroll behavior passed the Chromium, Firefox and WebKit browser suite recorded in `evidence/motion-overhaul/header-motion-control/browser.log` (24 tests). A clean local production build, type/static checks and tests ran again for this candidate, with logs in `evidence/release-candidate/`. The new archive was compared byte for byte against `dist/`. This paragraph records the pre-deployment candidate check. Hosted HTTPS and the owner-reported independent participant test are recorded below; formal instructor checkpoints did not occur. The local performance evidence predates Lenis and must not be described as a measurement of this candidate.

## Initial hosted verification — before the hosting correction, 6 December 2026

The owner reports an InfinityFree upload on 2026-12-06. Browser-tested public origin: https://xjoyken.xo.je/. Evidence: `evidence/launch/production-2026-12-06/results.json`, `extra.json`, screenshots and video. Browser output corresponds to candidate `5dc72cf` as detailed in `evidence/launch/STATUS.md`.

- T18 / AC-17: **PARTIAL**. HTTPS certificate was browser-accepted, all 18 main localized routes and all 12 localized project reloads returned 200, and 37/38 candidate files matched byte-for-byte with equivalent license text in the remaining file. At this initial check HTTP stayed HTTP and missing pages used the provider's English 404. The owner later uploaded configuration; the retest below verified 301 and custom HTTP 404.
- T01–T06 and T13: production Chromium direct routes, charset, language tags and titles passed. One actual KK→RU project switch retained NIR; EN/RU/KK equivalents and glyphs were inspected. All 12 project detail pages were reloaded successfully.
- T07, T08, T10 and T11: production desktop skip link/focus, a mobile-emulated menu and homepage axe serious/critical scan passed within the tested scope. A physical device and assistive-technology review remain untested.
- T12 and T17: live desktop WebGL scene reported running; keyboard paused and resumed it; scroll while paused progressed through extraction; wheel position progressed over successive frames. Reduced motion displayed the static fallback. Pointer screenshots changed during movement, but independent isolation from idle motion was not measured. The earlier local multi-engine suite and inertial emulation remain separately recorded.
- T14 and T16: project and contact targets were checked in page markup and homepage images loaded. Provider security challenge and provider-owned 404 requests are external hosting behavior. Do not describe the hosting layer as having no cookies or third-party requests. Pattern-based local source/secret and dependency review is `evidence/release-candidate/REVIEW.md`.
- T19 / AC-19: **PASS as owner-reported**. Alexandr used production on Windows/Firefox and reported mobile access; device/browser and test date/time were not provided. See `evidence/manual-testing/alexandr-owner-report.md`.
- T15: additional hosted Firefox and WebKit smoke checks loaded the page, operated the pause button and moved the page with wheel input. See `evidence/launch/production-2026-12-06/engines.json`. The broad hosted route matrix was run in Chromium.

## Owner-reported manual test

T19 / AC-19: Alexandr reported PASS for desktop access, homepage, all three languages, project details, motion control, navigation, mobile access, readability and defect reporting. Original feedback: “Ничего такого не было замечено”. Windows/Firefox was specified for desktop; mobile device/browser and test timestamp were not provided. See `evidence/manual-testing/alexandr-owner-report.md`. The owner subsequently uploaded a hosting configuration and the focused retest is recorded below.

## Hosting configuration retest — 6 December 2026

T18 / AC-17: the owner confirmed the configuration upload. In a fresh Chromium browser, HTTP home reached the HTTPS site after the provider challenge and a 301 redirect; an HTTP NIR URL returned 301 to HTTPS with its path and query intact. EN/RU/KK home pages and three representative localized projects returned 200. Missing paths at root, /ru/ and /kk/ returned the website's own English error page with status 404 at the original URL. No redirect loop or page-level JS error occurred in these checks. See `evidence/launch/hosting-retest/results.json`. RU and KK errors currently use the English 404. The owner later identified dist/.htaccess as the file used for deployment. Its exact local copy is tracked at deployment/infinityfree/.htaccess; the actual remote bytes remain unverified. The earlier 302 proposal is superseded.

## Final independent review scope

On a fresh production visit with JavaScript disabled, InfinityFree returned HTTP 200 with its JavaScript-required challenge rather than the site; raw reproduction: `evidence/launch/production-2026-12-06/no-js-final-review.json`. Thus AC-08 local fallback passed, but the hosted first-visit no-JavaScript case is a documented provider limitation. Final review and remaining owner decisions: `evidence/code-review/06-final-independent-review.md` and `docs/AGENTIC_REVIEW_DECISIONS.md`. No claim of full WCAG compliance or remote configuration byte identity is made.
