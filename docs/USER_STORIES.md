# User stories and acceptance criteria

Baseline IDs follow [the master brief](MASTER_BRIEF.md). The additional criteria make it testable in [traceability](TRACEABILITY.md).

| Story | As a visitor | AC | Given | When | Then |
| --- | --- | --- | --- | --- | --- |
| US-01 | I want to understand the author. | AC-01 | A home URL in EN, RU or KK | The page opens | The approved introduction, two education entries and future direction are visible. |
| US-02 | I want to inspect the author's learning. | AC-02 | The homepage | I navigate to learning and technologies | Six subjects have visible titles and descriptions, and the six technology groups contain exactly thirteen approved technologies. |
| US-03 | As a recruiter, I want to inspect each project. | AC-03 | Four homepage project links | I open each | Its localized approved description, exact stack and back link are visible. |
| US-04 | I want to read in my language. | AC-04 | Any home, project or privacy route | I choose EN, RU or KK | The equivalent page and corresponding metadata load. On the homepage the switcher retains recognized section anchors where enhancement is available. |
| US-05 | I need narrow-screen or keyboard navigation. | AC-05 | A keyboard or a 320–1920 CSS px viewport | I use the menu and links | Content is reachable without clipping or overflow. Focus is visible. Escape closes the opened mobile disclosure and returns focus to its trigger. |
| US-06 | I need control of decorative motion. | AC-06 | Reduced motion is enabled or the interactive scene is visible | I browse or use pause/play | Reduced motion suppresses nonessential motion from load. The localized interactive control stops and resumes movement without hiding content. |
| US-07 | I want to contact the author privately. | AC-07 | The contact section | I select a contact or privacy link | Targets match Appendix A and the privacy text is accessible. The site has no contact form or tracker. |
| US-08 | I want reliable direct access. | AC-08 | JavaScript is disabled or the scene is unsupported | I open, reload, or navigate back to a direct route | Approved content and native links are usable and a static hero is visible on home. |

| AC | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-09 | US-03 | Localized project pages | I inspect cards and open breadcrumb and next-project links | Four stable detail slugs and four conceptual artworks are present in all locales. Next retains locale and direct loads succeed. |
| AC-10 | US-01 | Home in each locale | I read the beyond-engineering and future sections | They cover the three approved competitions as participation, three approved hobbies, and career interests in applied AI, NLP and NPC AI. |
| AC-11 | US-04 | Locale source and built documents | I check keys, lang, metadata, hreflang and representative Kazakh letters | All three use equivalent essential keys, correct locale codes and localized metadata. Actual output visually renders the Kazakh examples. |
| AC-12 | US-05 | Home and any detail page | I follow skip, header and detail-back links | Links land at matching reachable destinations; native navigation works when scripts are disabled. |
| AC-13 | US-05, US-06 | Normal and reduced-motion viewports | I inspect semantics, control names, contrast, graphics handling and axe | Heading and landmark structure is meaningful, controls are named, decorative art is hidden from assistive technology, sampled normal text reaches 4.5:1 and covered routes have zero axe critical/serious violations. |
| AC-14 | US-07 | Production output and a fresh browser | I scan source and observe console, storage and requests before selecting a contact | Requests stay local, essential assets load, private evidence is absent, text is escaped and outbound links match the approved destinations. |
| AC-15 | US-06, US-08 | Production build on a recorded mobile lab profile | I measure home and move the hero offscreen or hide the document | Lighthouse reports performance, LCP and CLS against NFR-06 targets, and the scene schedules no continuous drawing while ineligible. |
| AC-16 | US-08 | Release source | I run documented install, build, type, dependency and artifact checks | The lockfile matches, static build succeeds, typed content passes, dependencies are reviewed and an archive can restore verified files. |
| AC-17 | US-08 | Owner-approved InfinityFree deployment | I request each locale, detail, privacy, linked asset and a missing route on desktop and mobile viewports | Each essential HTTPS URL opens directly, assets resolve, mobile and locale smoke tests pass and actual 404 and redirect behavior is recorded. |
| AC-18 | US-08 | Production output and supported engines | I run Chromium, Firefox and WebKit, including deep links and history | Engine results and unavailable engines are reported separately, with reproducible defects. |
| AC-19 | US-01, US-03, US-04, US-05, US-07 | A person other than the author or implementation agent | They use uncoached tasks to find a project, a language and contact/privacy | Their actual outcomes and feedback are recorded with consent, and real issues are fixed and retested or recorded as open. |
