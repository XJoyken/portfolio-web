# Acceptance and evidence traceability

Results for the local release candidate. PASS applies to the scope shown. PARTIAL signals executed local evidence and a remaining acceptance condition. Browser assertions were blocked at launch. [Acceptance criteria](USER_STORIES.md) · [Test procedure](TEST_PLAN.md) · [Release log](../evidence/test-results/candidate.txt) · [Browser launch log](../evidence/test-results/browser-engines.txt)

| AC | Requirements | Tests | Observed acceptance |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02, FR-07 | T01, T02, T21 | PASS · approved home content in all locales |
| AC-02 | FR-03, FR-05 | T02, T04 | PASS · six courses and thirteen technologies |
| AC-03 | FR-04, FR-05, FR-10 | T03, T13 | PASS · localized project documents and targets in built output |
| AC-04 | FR-09, NFR-02 | T05, T06 | PARTIAL · static route equivalence and metadata pass. live hash and switching pending |
| AC-05 | FR-10, NFR-01, NFR-03 | T08, T09, T10 | PARTIAL · semantic menu and synthetic focus behavior pass. rendered navigation and layouts blocked |
| AC-06 | FR-11, NFR-03 | T12 | PARTIAL · motion and fallback logic pass in synthetic DOM. rendered behavior blocked |
| AC-07 | FR-08, NFR-04 | T14, T16 | PASS · approved destinations, privacy and no form or tracker in source/output |
| AC-08 | FR-11, NFR-08 | T13, T15 | PARTIAL · direct handler and fallback pass. software-disabled viewing and history pending |
| AC-09 | FR-04 | T03, T13 | PASS · twelve detail documents, four slugs, artwork and valid back/next routes |
| AC-10 | FR-06, FR-07 | T21 | PASS · source and rendered content verified |
| AC-11 | FR-09, NFR-07 | T06, T20 | PARTIAL · character code points, types and metadata pass. glyph rendering pending |
| AC-12 | FR-10, NFR-02 | T07, T08, T10, T13 | PARTIAL · all link targets and fallback markup pass. keyboard and no-JS browser replay pending |
| AC-13 | NFR-03 | T10, T11 | PARTIAL · static semantics and sampled contrast pass. axe and computed focus pending |
| AC-14 | NFR-04, NFR-05 | T14, T16, T20 | PARTIAL · escaped local source, assets and destinations pass. runtime diagnostics pending |
| AC-15 | NFR-06 | T12, T17 | PARTIAL · scheduling verified synthetically. performance metrics pending |
| AC-16 | NFR-05, NFR-07 | T16, T20 | PARTIAL · standalone build, strict .ts check and archive pass. Astro build remains blocked |
| AC-17 | NFR-05, NFR-08 | T18, T20 | NOT RUN · hosting and HTTPS required |
| AC-18 | NFR-08 | T13, T15 | BLOCKED · Chromium, Firefox and WebKit stopped before navigation |
| AC-19 | NFR-02 | T19 | NOT RUN · separate participant required |

| Test | Verification | Observed test result |
| --- | --- | --- |
| T01 | EN home title, approved intro and headings | PASS · final static output |
| T02 | Education and all six subjects in EN/RU/KK | PASS · final static output |
| T03 | Four summaries and corresponding localized detail pages and stacks | PASS · final static output and direct handler |
| T04 | Exactly thirteen primary technologies and correct grouping | PASS · final static output |
| T05 | Route types, locale round trips and supported home hash retention | PARTIAL · all link equivalents pass. rendered round trip and hash pending |
| T06 | Localized metadata, lang, hreflang and glyph rendering | PARTIAL · code points and metadata pass. glyph painting pending |
| T07 | Desktop navigation and anchor targets | PARTIAL · anchor graph passes. rendered navigation pending |
| T08 | Mobile disclosure, Escape and focus | PARTIAL · disclosure and focus events pass synthetically. live focus pending |
| T09 | Responsive widths 320, 390, 768, 1024, 1440 and 1920 CSS px | BLOCKED · browser launch. responsive and screenshots pending |
| T10 | Tab sequence, visible focus and skip link | PARTIAL · semantics and synthetic focus pass. rendered focus pending |
| T11 | Axe, sampled contrast, semantics and graphics treatment | PARTIAL · sample contrast and text alternatives pass. axe pending |
| T12 | Pause/resume, reduced motion and content visibility | PARTIAL · reduced motion, pause, frame suspension and transition pairing pass synthetically |
| T13 | JavaScript disabled, graphics failure, direct routes, refresh and history | PARTIAL · direct handler, missing pages and graphics fallback pass. browser history and JS-off pending |
| T14 | Exact contact targets, privacy statement, no form or trackers | PASS · exact link targets and privacy. form submission N/A |
| T15 | Chromium, Firefox and WebKit coverage | BLOCKED · three engine startup failures recorded |
| T16 | Production build, assets, console, network and storage | PARTIAL · clean deterministic build and resource graph pass. live console/network pending |
| T17 | Mobile Lighthouse lab metrics and offscreen/hidden scene suspension | PARTIAL · offscreen/hidden scheduling passes synthetically. Lighthouse unavailable |
| T18 | Hosted HTTPS, redirects, 404 details, mobile and locale smoke tests | NOT RUN · hosting required |
| T19 | Manual tasks performed by a separate person | NOT RUN · participant required |
| T20 | Types and locale parity, dependency/secret review, archive and rollback source | PARTIAL · strict .ts checking, parity, escaping and archive pass. Astro lock pending |
| T21 | Approved participation, hobbies and career direction in each locale | PASS · approved wording across locales |
