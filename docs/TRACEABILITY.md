# Acceptance and evidence traceability

Initial plan. Update against the frozen production candidate with links to real browser reports, logs, screenshots and defects in private evidence. Distinguish PASS, FAIL, BLOCKED, NOT RUN and N/A. PASS applies to the verified scope. See [acceptance criteria](USER_STORIES.md).

| AC | Requirements | Tests | Initial result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02, FR-07 | T01, T02, T21 | NOT RUN |
| AC-02 | FR-03, FR-05 | T02, T04 | NOT RUN |
| AC-03 | FR-04, FR-05, FR-10 | T03, T13 | NOT RUN |
| AC-04 | FR-09, NFR-02 | T05, T06 | NOT RUN |
| AC-05 | FR-10, NFR-01, NFR-03 | T08, T09, T10 | NOT RUN |
| AC-06 | FR-11, NFR-03 | T12 | NOT RUN |
| AC-07 | FR-08, NFR-04 | T14, T16 | NOT RUN |
| AC-08 | FR-11, NFR-08 | T13, T15 | NOT RUN |
| AC-09 | FR-04 | T03, T13 | NOT RUN |
| AC-10 | FR-06, FR-07 | T21 | NOT RUN |
| AC-11 | FR-09, NFR-07 | T06, T20 | NOT RUN |
| AC-12 | FR-10, NFR-02 | T07, T08, T10, T13 | NOT RUN |
| AC-13 | NFR-03 | T10, T11 | NOT RUN |
| AC-14 | NFR-04, NFR-05 | T14, T16, T20 | NOT RUN |
| AC-15 | NFR-06 | T12, T17 | NOT RUN |
| AC-16 | NFR-05, NFR-07 | T16, T20 | NOT RUN |
| AC-17 | NFR-05, NFR-08 | T18, T20 | NOT RUN, hosting required |
| AC-18 | NFR-08 | T13, T15 | NOT RUN |
| AC-19 | NFR-02 | T19 | NOT RUN, human participant required |

| Test | Verification | Initial status |
| --- | --- | --- |
| T01 | EN home title, approved intro and headings | NOT RUN |
| T02 | Education and all six subjects in EN/RU/KK | NOT RUN |
| T03 | Four summaries and corresponding localized detail pages and stacks | NOT RUN |
| T04 | Exactly thirteen primary technologies and correct grouping | NOT RUN |
| T05 | Route types, locale round trips and supported home hash retention | NOT RUN |
| T06 | Localized metadata, lang, hreflang and glyph rendering | NOT RUN |
| T07 | Desktop navigation and anchor targets | NOT RUN |
| T08 | Mobile disclosure, Escape and focus | NOT RUN |
| T09 | Responsive widths 320, 390, 768, 1024, 1440 and 1920 CSS px | NOT RUN |
| T10 | Tab sequence, visible focus and skip link | NOT RUN |
| T11 | Axe, sampled contrast, semantics and graphics treatment | NOT RUN |
| T12 | Pause/resume, reduced motion and content visibility | NOT RUN |
| T13 | JavaScript disabled, graphics failure, direct routes, refresh and history | NOT RUN |
| T14 | Exact contact targets, privacy statement, no form or trackers | NOT RUN, form submission N/A |
| T15 | Chromium, Firefox and WebKit coverage | NOT RUN |
| T16 | Production build, assets, console, network and storage | NOT RUN |
| T17 | Mobile Lighthouse lab metrics and offscreen/hidden scene suspension | NOT RUN |
| T18 | Hosted HTTPS, redirects, 404 details, mobile and locale smoke tests | NOT RUN, hosting required |
| T19 | Manual tasks performed by a separate person | NOT RUN, human participant required |
| T20 | Types and locale parity, dependency/secret review, archive and rollback source | NOT RUN |
| T21 | Approved participation, hobbies and career direction in each locale | NOT RUN |
