# Portfolio requirements

Source: [Master brief](MASTER_BRIEF.md), sections 1–7 and Appendix A.

## Goals, audience and scope

Recruiters and collaborators can understand the author's AI engineering interests, inspect four projects, and use approved professional contact channels. Teachers and classmates can view study and project work and verify the engineering process from privately shared evidence. Each visitor can access equivalent content in English, Russian or Kazakh, including on a narrow screen, using a keyboard or with motion disabled.

The brief specifies a static Astro site on an InfinityFree subdomain over HTTPS after owner approval. Appendix A defines public facts. English and Kazakh wording and name spellings require owner review. The site includes four project summaries and detail pages, study and career direction, a decorative hero, and approved contact links. The scope excludes demos, terminal, chat, login, server runtime, database, tracking, a contact form, loader, portrait, invented availability, and unapproved personal data or claims. The assignment deadline given in the brief is 2026-12-06 at 23:59:59.

## Functional requirements

| ID | Requirement | Acceptance |
| --- | --- | --- |
| FR-01 | Present the approved name and introduction on each home route. | AC-01 |
| FR-02 | Show KBTU degree, third-year status and school graduation in 2024. | AC-01 |
| FR-03 | Show all six approved subjects with their descriptions. | AC-02 |
| FR-04 | Show four summaries and matching directly loadable project routes with breadcrumb, conceptual art and next-project navigation. | AC-03, AC-09 |
| FR-05 | Group exactly thirteen primary technologies and show each project's supplied stack. | AC-02, AC-03 |
| FR-06 | Present the three named competitions as participation and the three approved hobbies. | AC-10 |
| FR-07 | Present the approved future direction in ML/AI engineering, including longer-term NPC AI interests. | AC-01, AC-10 |
| FR-08 | Offer the supplied GitHub, LinkedIn and mailto destinations and localized privacy. | AC-07 |
| FR-09 | Provide EN/RU/KK on each main route and equivalent destinations when switching. | AC-04, AC-11 |
| FR-10 | Provide semantic header, anchors, skip link, mobile navigation, and project back and next links. | AC-03, AC-05, AC-12 |
| FR-11 | Provide decorative hero art, a localized header control for ambient neural motion while the desktop WebGL scene is available, and a static fallback. Scroll-driven motion remains usable while ambient motion is paused. | AC-06, AC-08 |

## Nonfunctional requirements

| ID | Requirement | Acceptance |
| --- | --- | --- |
| NFR-01 | Fit 320–1920 CSS px without unintended horizontal overflow, clipped controls, or text hiding content. | AC-05 |
| NFR-02 | Provide legible hierarchy, visible controls, reliable navigation and contextual locale links. | AC-04, AC-12, AC-19 |
| NFR-03 | Target WCAG 2.2 AA through semantics, keyboard/focus behavior, contrast, accessible names and reduced motion. | AC-05, AC-06, AC-13 |
| NFR-04 | Collect no visitor personal data or analytics in the app, and publish only approved information and assets. | AC-07, AC-14 |
| NFR-05 | Use HTTPS on the public host, safe links, escaped text, no untrusted inputs, and a reviewed dependency lock. | AC-14, AC-16, AC-17 |
| NFR-06 | Target mobile Lighthouse performance ≥90, lab LCP ≤2.5 s and CLS ≤0.1, defer effects, and suspend ineligible rendering. Record the actual profile and measurements. | AC-15 |
| NFR-07 | Keep typed content, key parity, stable route construction, reusable layouts, locked resolved dependencies, and documented commands. | AC-11, AC-16 |
| NFR-08 | Preserve core content without JavaScript or WebGL, support deep links and history, record browser coverage and maintain a rollback artifact. | AC-08, AC-17, AC-18 |

## Risks and controls

| Risk | Impact | Control and evidence |
| --- | --- | --- |
| Unapproved translation changes or missing glyphs | Misleading or unreadable portfolio | Use Appendix A, typed parity, UTF-8 and glyph-capable fonts. Verify all locales in browsers and on host. Owner confirms translations and name. |
| GPU capability or sustained rendering | Missing art, battery use, poor performance | Local static artwork and lifecycle-controlled enhancement. Test graphics failure, reduced motion, pause and viewport behavior. |
| Locale or mobile navigation regression | Broken deep links or unreachable sections | Static route manifest, native link targets and production browser matrix. |
| Conceptual art or supplied latency claim misread | Implied product evidence | Keep visuals abstract and label them. Preserve the approved latency wording without new measurements. |
| Public release includes evidence or secrets | Privacy and account harm | Upload build assets only, inspect archives, and keep evidence private. |
| Hosting redirects or unavailable capabilities | Missing locale routes, assets or HTTPS | Check public host behavior after deployment and retain rollback archive. |
| Registry or tooling unavailable | Requested build or test stack cannot run locally | Record actual install failure and fallback. Verify official-target commands separately if access becomes available. |
| Missing human or teacher evidence | Incomplete assignment | Track gates separately and attach verified observations only. |
