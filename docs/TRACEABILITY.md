# Acceptance and evidence traceability

These results cover the verified local Astro candidate (`5dc72cf` + final Lighthouse retest), live production checks on `https://xjoyken.xo.je/` (including `.htaccess` 301/404 retest) and the independent participant test.

| AC | Requirements | Tests | Observed acceptance |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02, FR-07 | T01, T02, T21 | PASS · approved home content in EN, RU and KK |
| AC-02 | FR-03, FR-05 | T02, T04 | PASS · six subjects and thirteen grouped technologies |
| AC-03 | FR-04, FR-05, FR-10 | T03, T13 | PASS · built and browser-rendered localized project pages |
| AC-04 | FR-09, NFR-02 | T05, T06 | PASS · route equivalence, home hash retention and metadata |
| AC-05 | FR-10, NFR-01, NFR-03 | T08, T09, T10 | PASS · six widths (320–1920 px), visible keyboard focus and mobile menu |
| AC-06 | FR-11, NFR-03 | T12 | PASS · localized header control pauses ambient WebGL while scroll narrative continues; compact SVG and reduced-motion fallbacks |
| AC-07 | FR-08, NFR-04 | T14, T16 | PASS · approved contacts, localized privacy and zero external pre-click requests |
| AC-08 | FR-11, NFR-08 | T13, T15 | PARTIAL · local no-JS reading/navigation and WebGL fallback pass; fresh InfinityFree visit hits provider JS challenge |
| AC-09 | FR-04 | T03, T13 | PASS · twelve detail documents, four slugs, original conceptual art and valid back/next routes |
| AC-10 | FR-06, FR-07 | T21 | PASS · approved competition participation, hobbies and career direction |
| AC-11 | FR-09, NFR-07 | T06, T20 | PASS · strict type parity, metadata, UTF-8, Kazakh glyphs verified in browser and live site |
| AC-12 | FR-10, NFR-02 | T07, T08, T10, T13 | PASS · anchors, focus restoration and native links across Chromium, Firefox and WebKit |
| AC-13 | NFR-03 | T10, T11 | PASS (automated scope) · visible skip focus, sampled WCAG contrast and zero axe serious/critical violations across 21 pages |
| AC-14 | NFR-04, NFR-05 | T14, T16, T20 | PASS · safe copy, escaped templates, allowlisted links and zero app storage/trackers |
| AC-15 | NFR-06 | T12, T17 | PASS locally · final build with Lenis and header control achieved mobile Lighthouse median **100** performance, **100** accessibility, **LCP 1351 ms**, **CLS 0** (`evidence/test-results/lighthouse-final-5dc72cf.txt`) |
| AC-16 | NFR-05, NFR-07 | T16, T20 | PASS · pinned Astro build, strict TypeScript (0 errors), `npm audit` (0 findings), MIT + third-party licenses and verified archive |
| AC-17 | NFR-05, NFR-08 | T18, T20 | PASS (production scope) · HTTPS TLS 1.3, HTTP->HTTPS 301 redirect, direct localized routes and custom HTTP 404 verified; local `.htaccess` preserved at `6fe7510` |
| AC-18 | NFR-08 | T13, T15 | PASS · Chromium, Firefox and WebKit |
| AC-19 | NFR-02 | T19 | PASS · independent participant test by Alexandr (2026-12-06 ~13:10 Asia/Almaty; Windows/Firefox and Xiaomi/Google Chrome) |

| Test | Verification | Observed test result |
| --- | --- | --- |
| T01 | EN home title, approved intro and headings | PASS · static output and three browser engines |
| T02 | Education and all six subjects in EN/RU/KK | PASS · exact approved sources |
| T03 | Four summaries and twelve localized detail pages | PASS · links, content, direct loading and history |
| T04 | Exactly thirteen primary technologies and correct grouping | PASS · static output |
| T05 | Locale round trips and supported home hash retention | PASS · all equivalents and rendered path/hash behavior |
| T06 | Metadata, `lang`, `hreflang` and glyph rendering | PASS · exact tags and desktop/mobile visual samples in EN/RU/KK |
| T07 | Desktop navigation and anchor targets | PASS · anchor graph and browser activation |
| T08 | Mobile disclosure, Escape, link click and focus | PASS · including corrected WebKit link activation |
| T09 | Layout at 320, 390, 768, 1024, 1440 and 1920 CSS px | PASS · 18 primary routes per width in three engines |
| T10 | Tab sequence, visible focus and skip link | PASS · rendered keyboard assertions |
| T11 | axe, sampled contrast, semantics and graphics | PASS · 21 documents per engine scanned for serious/critical issues |
| T12 | WebGL2 pause/resume, reduced motion and compact fallback | PASS · localized header control, keyboard activation, draw counters, paused scroll updates and deferred mobile assets |
| T13 | JS disabled, graphics failure, direct routes, refresh and history | PASS · native nav, localized 404 handler and SVG fallback locally |
| T14 | Exact public contacts, privacy and forms | PASS · approved targets and privacy. Form submission N/A. |
| T15 | Chromium, Firefox and WebKit | PASS · locked Playwright engines (24/24 browser tests) |
| T16 | Built assets, console, network and storage | PASS · no missing assets, runtime errors, external requests or site storage |
| T17 | Lighthouse mobile lab and offscreen frame scheduling | PASS · final-release 3-run median: **100** performance, **100** accessibility, **LCP 1351 ms**, **CLS 0** (`evidence/test-results/lighthouse-final-5dc72cf.txt`) |
| T18 | Hosted HTTPS, redirects and smoke tests | PASS · valid TLS, HTTP `301` redirect preserving path/query, EN/RU/KK routes and custom HTTP `404` (`evidence/launch/hosting-retest/results.json`); RU/KK missing paths use shared English 404 |
| T19 | Manual test by independent participant | PASS · Alexandr tested live site on 2026-12-06 ~13:10 Asia/Almaty on Windows/Firefox and Xiaomi/Google Chrome (`evidence/manual-testing/alexandr-owner-report.md`) |
| T20 | Type/parity, pinned lock, audit, source and archive integrity | PASS · TypeScript 6.0.3 (12 files), 25 static tests, `npm audit` (0 findings) and archive checksum verification |
| T21 | Approved participation, hobbies and future direction | PASS · all locales |

## Key production and regression verification notes

- **Release candidate `5dc72cf`**: passed 25 Node static tests (`npm run check`), 24 multi-engine Playwright browser checks (`evidence/motion-overhaul/header-motion-control/browser.log`) and 3 mobile Lighthouse runs on the final build including Lenis (`100/100`, LCP `1351 ms`, CLS `0`).
- **Live InfinityFree verification (`https://xjoyken.xo.je/`, 6 December 2026)**: valid TLS 1.3 certificate, all 18 main routes and 12 localized project reloads returned `200`, and 37/38 deployed files matched `5dc72cf` byte-for-byte (with CRLF/LF-equivalent license text in the 38th). After uploading `.htaccess` (tracked locally at `deployment/infinityfree/.htaccess`, commit `6fe7510`), a fresh Chromium retest verified HTTP->HTTPS `301` redirection with path/query preservation and custom HTTP `404` responses (`evidence/launch/hosting-retest/results.json`).
- **Known documented limitations**: InfinityFree's free-tier browser verification (`aes.js` / `?i=1`) requires JavaScript and a technical cookie on a fresh visit; missing paths under `/ru/` and `/kk/` serve the shared English custom 404 page; remote `.htaccess` bytes were not downloaded back from FTP for byte comparison; full manual assistive-technology WCAG certification is not claimed.
