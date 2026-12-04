# Personal Portfolio — Codex Autonomous Multi-Agent Master Brief

Status: executable project specification based on the owner's approved content and visual direction. This file is not evidence of completed implementation, testing, or teacher approval. When the owner explicitly launches this brief in Codex, treat that instruction as authorization to execute the local workflow end to end, within actual workspace permissions. Do not require a separate owner message for each local phase. Read Section 0 first; it governs execution. Retain the owner's approval gates for public release, translations, external permissions, and real human evidence.

## 0. START HERE — autonomous orchestration contract

You are the lead Codex orchestrator, responsible for delivering the complete repository, not just a plan or code snippets. This single Markdown file is sufficient input for initial local work. It contains the assignment, approved content, design and test specification. The original teacher slides are optional supplementary input; if absent, do not block on them or invent additional requirements. Treat Appendix A as the sole source of personal facts. Do not ask for more biography or project details. Do not include agent infrastructure or evidence in the published site.

### 0.1 Bootstrap the workspace yourself

1. Inspect the current working directory, existing files, Git status, OS, available Node/npm/Git/Codex tools, browser capabilities, existing skills, MCP servers and subagent support. Never overwrite unrelated files or an existing repository history. If the directory is not a dedicated project, create a `personal-portfolio/` subdirectory and work there. Otherwise initialize in the current directory. Preserve this brief verbatim under `docs/MASTER_BRIEF.md` (do not remove the original).
2. Initialize Git if needed; scaffold the complete project and documentation structure below. Create root `AGENTS.md` immediately, including commands, content restrictions, phase gates, file ownership, evidence rules and acceptance criteria, and reference `docs/MASTER_BRIEF.md`. Use the existing user Git identity if configured; do not invent an identity. If commits are blocked by missing identity, document that and preserve actual snapshots instead.
3. Inspect official Codex documentation for the installed client's configuration format before writing files. Prefer repository-scoped settings, not global user settings. Enable actual native subagent delegation when supported and permitted. Create project roles and skills below. Do not pretend a TOML file or a role label constitutes a running agent. Check that the environment discovers the configuration; if a restart/trust approval is necessary, explain exactly what is needed and use available built-in agents or sequential independent passes until the owner can enable it. Do not stop local development merely because an optional tool cannot be enabled.
4. Create `docs/ENVIRONMENT.md` with actual capabilities, versions, source URLs, install/configuration commands, permissions, and fallbacks. Do not disable sandbox/approval controls, use administrator privileges, access unrelated files or ask for account credentials. Network downloads and trusted external tools may be used only when permitted by the actual environment; respect approval prompts. Inspect official sources before installing, pin resolved versions or commit references where practical, preserve licenses and never execute arbitrary scripts found in untrusted reference material.
5. Create `docs/EXECUTION_PLAN.md` and `docs/PROGRESS.md`: phase dependencies, responsible agent, concrete deliverables, actual status (TODO/IN PROGRESS/DONE/BLOCKED), validation commands, evidence paths and blockers. Update them after each phase so a resumed session can continue without reconstructing state. The brief remains the authoritative scope.

### 0.2 Agent team and real delegation

Use native subagents rather than building a separate agent application or using paid API keys. The main agent is the sole orchestrator/integrator. Define these project agents using the current documented Codex format, usually one TOML file per role under `.codex/agents/`. Use `name`, `description`, and `developer_instructions` with explicit inputs/outputs and write boundaries. Inherit available model settings rather than hard-coding a model the owner might not have. Prefer 3 concurrent agents maximum, depth 1 where supported; no recursive agent spawning. Start agents only for meaningful work and await actual results before integration. The following are roles, not claims of existing agents:

| Role / file | Responsibility | Ownership / output |
|---|---|---|
| `requirements_architect.toml` | Requirements, backlog, stories, UML, privacy and architecture | docs requirements/design/diagrams; no application code |
| `visual_designer.toml` | Original editorial layout, design tokens, desktop/mobile wireframes, motion storyboard and project illustration direction | docs/design, references; no application code |
| `content_i18n.toml` | Faithful EN/RU/KK translations and content parity; flag ambiguous translations | src/content and locale dictionaries after shared interfaces agreed; no invented facts |
| `frontend_engineer.toml` | Astro scaffold, static routes, semantic layouts, components, responsive styling | src/pages, src/layouts, src/components (except agreed motion files), src/styles; coordinate i18n integration |
| `motion_engineer.toml` | Three.js hero, static fallback, GSAP motion, transitions, mobile and reduced-motion behavior | dedicated src/scripts/motion and neural scene component; no unrelated rewrites |
| `qa_engineer.toml` | Playwright, axe, responsive screenshots, cross-browser and regression testing | tests, evidence/test-results; report defects with reproduction and do not silently fix product code |
| `independent_reviewer.toml` | Fresh-context security, accessibility, requirements, maintainability review | read-only inspection of frozen candidate; evidence/code-review findings; no edits to reviewed code |
| `release_documenter.toml` | Traceability, deployment package, report drafting and evidence assembly | docs, submission; no fabricated evidence or public upload |

Each delegation must provide the role's task, relevant brief sections, current repository map, exact permitted paths, acceptance criteria, expected output and commands. Require file/line evidence, actual tool results and unresolved blockers. Save actual task/response transcripts or exportable session records. Never claim a role was spawned if it was only simulated sequentially. Do not start simultaneous writers on the same file. Use separate worktrees if supported and worthwhile; otherwise assign disjoint paths and serialize conflicting work. The orchestrator resolves conflicts, verifies changes, runs integration tests, and commits completed stages. Reviewers must not review only summaries: provide the actual repository and acceptance criteria. A fresh review can be a native subagent or separate real Codex session; if neither is available, label self-review honestly and request a fresh review as an outstanding action.

### 0.3 Skills — create and use, do not merely list

Discover installed skills first. Use trusted existing frontend design and browser skills if available; prefer official sources. Use the official skill creator/installer if available. Create the following lightweight repository-local skills under `.agents/skills/<name>/SKILL.md` with valid YAML front matter (`name`, `description`) and concrete reusable procedures; include references only where needed. Each skill must link to the canonical brief/requirements rather than duplicate conflicting content:

- `portfolio-design`: design-system constraints, non-generic editorial composition, mobile-first layout, screenshot comparison, all-locale visual QA.
- `portfolio-motion`: GSAP/Three.js lifecycle, section triggers, cleanup, performance, reduced-motion and no-WebGL fallback, motion QA.
- `portfolio-i18n`: locale routing, parity, translation validation, Kazakh glyphs, metadata, approved content restrictions.
- `portfolio-quality`: Playwright, axe, keyboard, browser/viewport coverage, traceability, real defect/retest evidence.
- `portfolio-evidence-release`: real AI exchange preservation, commit snapshots, privacy-safe evidence, PDF/submission packaging and static hosting checks.

Optional official upstream skills: OpenAI Frontend App Builder (https://github.com/openai/plugins/tree/main/plugins/build-web-apps/skills/frontend-app-builder ; verify current path or marketplace listing), official GSAP skills (https://github.com/greensock/gsap-skills ; select core/ScrollTrigger and only relevant extras), OpenAI browser/Playwright and screenshot skills (https://github.com/openai/skills ; verify current curated paths). GSAP upstream documents `npx skills add https://github.com/greensock/gsap-skills`; prefer project-scoped installation, inspect source/license and confirm the installed CLI's flags first. Do not create fake official skills if unavailable. A local skill is instructions, not a new runtime tool; if discovery requires reloading, read the skill files directly and note that fallback.

### 0.4 MCP and browser tooling — actual configuration

Prefer an already working built-in browser or Playwright for browser inspection. For absent capabilities, configure the minimum useful project-scoped MCP servers in `.codex/config.toml` using the supported schema after checking actual availability. The project must be trusted for project MCP configuration to load. Do not overwrite existing configuration or duplicate servers. These are approved candidates to evaluate, not a requirement to install all three:

| Tool | Purpose | Source | Fallback |
|---|---|---|---|
| Playwright MCP | browser interaction, screenshots, checking routes/locales | https://github.com/microsoft/playwright-mcp | local Playwright tests/CLI or built-in browser |
| Chrome DevTools MCP | console/network/performance and layout debugging | https://github.com/ChromeDevTools/chrome-devtools-mcp | Playwright traces, local Lighthouse/DevTools |
| Context7 | current library documentation | https://github.com/upstash/context7 | official Astro, GSAP, Three.js and Tailwind docs |

Illustrative configuration (verify current client and upstream options; resolve exact package versions before executing; include only missing tools that are actually useful):

```toml
[agents]
max_concurrent_threads_per_session = 3

[mcp_servers.playwright]
command = "npx"
args = ["-y", "@playwright/mcp@latest"]

[mcp_servers.chrome_devtools]
command = "npx"
args = ["-y", "chrome-devtools-mcp@latest"]

[mcp_servers.context7]
command = "npx"
args = ["-y", "@upstash/context7-mcp@latest"]
```

The sample uses upstream package identifiers; `@latest` is illustrative, not a reproducible pin. Check installed client schema (older versions may use `max_threads`) and server requirements; pin tested releases, avoid secrets in config, use isolated browser profiles, never reuse personal authenticated browser sessions, and disable optional external telemetry where documented. Prefer local docs and testing to forwarding source/private content to MCP services. Verify discovery and perform a real minimal browser/documentation operation; `codex mcp list` or the client's MCP UI can help but a config listing alone is not a successful test. New configuration may require a new session, project trust or approval. Continue with local fallbacks when possible. Figma, GitHub MCP, paid APIs and custom server development are unnecessary. Git CLI is sufficient for local history.

Official setup references (recheck against installed version): https://developers.openai.com/codex/subagents ; https://developers.openai.com/codex/skills ; https://developers.openai.com/codex/mcp ; https://developers.openai.com/codex/guides/agents-md .

### 0.5 Target generated tree

```text
personal-portfolio/
  AGENTS.md
  README.md
  .gitignore
  .codex/
    config.toml
    agents/                     # actual supported role definitions above
  .agents/skills/               # five project-specific skill directories
  docs/
    MASTER_BRIEF.md
    ENVIRONMENT.md
    EXECUTION_PLAN.md
    PROGRESS.md
    REQUIREMENTS.md
    USER_STORIES.md
    BACKLOG.md
    CONTENT_INVENTORY.md
    PRIVACY_ETHICS.md
    ARCHITECTURE.md
    DESIGN_SYSTEM.md
    MOTION_DESIGN.md
    TEST_PLAN.md
    TRACEABILITY.md
    DEPLOYMENT.md
    HUMAN_ACTIONS.md
    decisions/
    diagrams/                   # editable Mermaid or PlantUML
    wireframes/
  references/                   # original reference sketches / storyboard
  src/                          # actual Astro application, see section 3
  public/                       # local approved assets only
  tests/
  scripts/                      # repeatable build/QA/evidence commands
  evidence/                     # private by default; exclude from public build
    ai-exchanges/
    checkpoints/
    screenshots/
    test-results/
    code-review/
    iterations/
    launch/
  submission/                   # generated from actual evidence only
  package.json
  package-lock.json
  astro.config.mjs
```

Adapt filenames to the actual project as needed; record the map in README. Create meaningful documents, not empty folders as evidence. Keep sensitive transcripts and generated submission files out of public Git unless explicitly reviewed/approved. Ensure `dist/` contains only deployable website assets.

### 0.6 Autonomous schedule and stopping policy

Run phases P1–P8 below automatically in order. Phase gates are technical and evidentiary, not requests for owner confirmation after every phase. Parallelize requirements/design research only where dependencies permit, integrate MVP before motion, freeze a candidate before independent review, and regress after every fix. Preserve MVP even if advanced graphics fail. Do not spend disproportionate time on tool setup or complex graphics at the expense of mandatory requirements. After each phase, save output, actual tests, screenshots where possible, and commit or snapshot. If necessary, continue on unaffected tasks after a blocker. Never falsely report completion.

Owner-only gates: final confirmation of translations/name spelling and any privacy clarification; actual teacher supervision feedback; actual manual test by another person; verification and decisions on reviewer findings; account creation/hosting access, public publication and submission. Do not publish or push remotely without explicit authorization for that action. Prepare release candidate and exact upload instructions even if hosting is unavailable. Produce a short `docs/HUMAN_ACTIONS.md` checklist with only genuinely outstanding actions; do not ask for information already in this brief. If asked for an approval by the environment, respect it. Do not bypass security restrictions.

Evidence rule: capture the actual initial prompt/first usable output, plus at least six real meaningful exchanges across the required topics. Preserve actual complete messages where the client exposes them, including genuine delegated task/response pairs, date/tool/model if visible, and evaluation. Do not reconstruct missing transcripts from memory or fabricate debugging/review. A single user kickoff may not satisfy the teacher's six-exchange requirement by itself: retain actual subagent exchanges and flag the need for owner-exported or additional real conversations if the teacher requires human-to-AI exchanges or full transcripts are inaccessible. Preserve actual review findings; owner decides accepted/corrected/rejected with evidence. Draft reports from real artifacts and clearly mark drafts, not-run checks and missing human evidence. Final local deliverables: functioning build, actual tests and screenshots, source and diagrams, release candidate, report and AI evidence draft PDFs where feasible, Demo.txt draft with real commit and pending URL clearly marked, and one concise final status summary. Never mark the whole assignment ready to submit until remaining human/hosting requirements have been completed.

## 1. Objective and non-negotiable scope

Build an original, cinematic, dark, interactive AI engineering student portfolio for Даниел Абдурахманов. The homepage tells a coherent story; four separate project detail pages provide shareable links. The portfolio is a static, multilingual website, hosted on the required free InfinityFree subdomain over HTTPS.

Use ONLY the approved personal content in Appendix A. Translate faithfully into English and Kazakh; have the owner verify both translations before release. Do not search the owner’s profiles for extra information. Do not invent biography, dates, numbers, skills, affiliations, results, benchmarks, awards, screenshots, team roles, project status, repositories, or links. Do not add project demos, terminal, chatbot, login, database, analytics, tracking, contact form, artificial loader, fake availability status, or portrait. A professional email mailto link is sufficient for contact. Project-specific pages may use the same approved descriptions and project-specific illustrations, not fabricated extra case-study details. If the owner later provides actual project screenshots, use those instead of conceptual visuals. Do not download or copy another portfolio design.

## 2. Assignment checklist (Lesson 14 — Software Engineering — TSIS 01)

- T1: document audience, goals, scope, risks, constraints, exclusions; at least 8 FR and 6 NFR; 6 user stories with Given/When/Then and stable FR/NFR/US/AC IDs; prioritized backlog; at least two real iterations; record actual changes after supervision checkpoints.
- T2: content inventory in EN/RU/KK, asset sources/owners/licenses, public/private/omitted classification, privacy and ethics assessment, safe professional contact.
- T3: sitemap, desktop and mobile low-fidelity wireframes; one use-case or sequence diagram and one component or class diagram, editable Mermaid or PlantUML source; architecture, navigation, language switching, storage, at least two design decisions with trade-offs.
- T4: exact initial implementation prompt and first usable output; semantic HTML, maintainable CSS, appropriate JS; content separated from presentation; repository, meaningful real commits, README.md and AGENTS.md; audit dependencies, secrets, placeholders, fabricated claims.
- T5: full EN/RU/KK essential content, navigation, buttons, messages and metadata; switch on each main page without losing context; UTF-8, correct page lang, check Kazakh and Cyrillic on hosted site, owner reviews translations.
- T6: traceability matrix mapping each acceptance criterion to tests and actual results; at least 12 executed tests; navigation, languages, responsive, links, forms (not applicable: no form; explicitly document), accessibility, browser compatibility, errors, hosted checks; automated checks and real manual user testing with at least one other person; evidence, defects, fixes; HTTPS, secret handling, graceful failure, source backup.
- T7: preserve at least 6 meaningful AI exchanges (planning, implementation, testing, debugging, refactoring, review), exact prompts and complete responses, visible tool/model and date; separate agent review for requirements, security, accessibility, maintainability; owner verifies findings; record at least 3 genuinely accepted, 1 corrected and 1 rejected suggestion with evidence and reasons. Never fabricate findings or create artificial disagreements to meet counts.
- T8: free InfinityFree account/subdomain, upload release using File Manager or FTP, HTTPS; test hosted pages/languages/assets/mobile; tag/archive release, record actual public URL, commit ID, date, screenshots and limitations; 400–600 word owner-reviewed reflection on actual process.
- Five checkpoints: requirements, design, prototype, quality, launch. Record actual status and feedback only. Do not imply teacher approval unless it happened.
- Submission: 01_Report.pdf; 02_Source or repository link; 03_AI_Evidence.pdf; 04_Demo.txt (URL, commit, known limitations; no credentials, since no login). Never include private account/hosting/repository credentials. Deadline stated in source: 2026-12-06 23:59:59.

## 3. Proposed stack and architecture

Astro (static output), TypeScript, Tailwind CSS plus custom CSS, GSAP/ScrollTrigger, Three.js (one hero scene only), native View Transition API or Astro client router if genuinely needed and verified, Lucide icons if useful, Playwright and axe-core. Keep dependencies minimal; verify installed versions and official docs before using APIs. Node runs locally for development/build, NOT on InfinityFree. Deploy only the contents of dist/ to htdocs. No server runtime, external fonts/analytics/API calls at runtime. Prefer ordinary static page links and progressive enhancement. Avoid client router unless necessary; if used, explicitly manage GSAP/WebGL setup/teardown on navigation and verify browser back/forward.

Routes: / (English root), /ru/, /kk/; /projects/almatynest/, /projects/nir/, /projects/university-management-system/, /projects/online-chess-platform/ and equivalent /ru/projects/... and /kk/projects/...; /privacy/, /ru/privacy/, /kk/privacy/; localized accessible 404 behavior where hosting permits. Keep slugs stable. No SPA fallback required. Ensure direct navigation and refresh work on static hosting. Language switcher maps equivalent routes and keeps section anchors where practical. Use visible EN / RU / KZ labels if desired, but locale code, HTML lang and hreflang must be `kk` for Kazakh. Provide localized title, description, alt text, UI labels, ARIA labels and metadata. Use semantic headings, landmarks, native links, meaningful focus, skip link, and no JavaScript dependency for reading content or navigation.

Suggested files:
```
AGENTS.md
README.md
src/
  components/       # Header, Hero, NeuralScene, Education, Subjects, Projects, Stack, Beyond, Future, Footer
  layouts/          # BaseLayout, ProjectLayout
  content/          # typed locale dictionaries, project identifiers, asset metadata
  i18n/             # locale route mapping, translation key validation
  pages/            # static localized routes
  scripts/          # motion lifecycle, hero scene, navigation
  styles/           # tokens, typography, responsive and motion CSS
public/             # optimized local assets
tests/             # automated checks
docs/               # requirements, backlog, design, diagrams, decisions, ethics, traceability, deployment
evidence/          # actual AI transcripts, checkpoints, tests, screenshots, review
```
Keep evidence out of public/ and dist/. Review transcripts for private credentials or secrets before submission; if any redactions are needed, mark them transparently. Use a local/private evidence folder when appropriate. Preserve original prompt/output locally. Do not publish passwords, grades, IDs, documents, or private data.

## 4. Visual system

Aesthetic: premium cinematic digital engineering, not a generic AI-generated landing page. Near black, restrained periwinkle accent, large editorial type, thin dividing rules, asymmetrical compositions, visible hierarchy, generous whitespace. No gradient overload, glow overload, glassmorphism everywhere, repetitive rounded cards, fake metrics, neon cyberpunk, or stock photos of engineers.

Proposed tokens (not a claim of measured contrast): background #08090B, surface #13161B, primary #EDEEF2, secondary #969CA8, accent #8DA8FF, border #272B33. Verify actual WCAG AA contrast, including all interactive states. Use a high-quality locally hosted typeface supporting English, Russian and all Kazakh Cyrillic characters (e.g. verify Noto Sans glyphs and font license); optionally a compatible mono face for section indices. If not available use system sans. No external font requests. Test heading wraps for all locales; no forced line breaks that break translations.

Desktop: 12-column grid, content max-width ~1440px, side gutters 64–96px, section spacing 104–144px, display heading clamp(3rem, 6vw, 7rem). Tablet: gutters ~32px. Mobile: 20–24px gutters, section spacing 64–88px, display heading ~36–52px adjusted to actual language/viewport. Body 16–18px, comfortable line-height. Keep 44px touch targets where possible. Test 320px wide and avoid horizontal overflow. Sizes are initial proposals; actual typography may be adjusted after visual inspection without changing content or aesthetic.

### 4.1 Homepage composition

1. HERO — near full viewport, left editorial title and approved introduction, right interactive abstract neural structure. Header with identity, section anchors and language switcher; accessible mobile menu. One primary link to projects and one subtle contact link. No photo, no fake title/seniority, no loader.
2. EDUCATION — two chronological entries, thin vertical line and restrained dates. Use 2024 only for school graduation; current KBTU third year as provided. No guessed start date or other biographical facts.
3. COMPLETED SUBJECTS — six subject rows or editorial two-column grid, not six identical icon cards. Full approved descriptions visible without hover.
4. SELECTED PROJECTS — two large featured projects (AlmatyNest, NIR), then two secondary projects. Use distinctive abstract illustrations (not fake screenshots) with titles, real supplied descriptions, tech tags and links to detail pages. Desktop can alternate image/text placement; mobile stacks vertically. No forced horizontal scroll, no interactive demos. All four projects get detail pages with approved content only.
5. TECH STACK — grouped list: languages (Python, C++, Java, TypeScript); ML/NLP (PyTorch, LightGBM, FastText); web/backend (Django, Angular, FastAPI); data (PostgreSQL); game development (Unreal Engine); tools (Git). No percentages, proficiency scores, or added skills. Next.js and WebSockets appear only as supplied project-specific technologies.
6. BEYOND ENGINEERING — competitions and hobbies; participation only, not awards or wins. A compact editorial layout rather than inventing photos.
7. FUTURE — the supplied career direction as a concise closing section. No claim of current employment.
8. CONTACT — actual GitHub, LinkedIn and mailto, privacy link, no extra contact channels. Footer has no unnecessary public personal details.

### 4.2 Project artwork direction

Create original lightweight SVG or CSS artwork, decorative and labeled as conceptual where it could be mistaken for product UI. Never create fake prediction metrics, actual financial outcomes, latency measurements or screenshots.
- AlmatyNest: abstract city blocks, location markers and contour/grid lines, restrained blue accents; visual metaphor for real estate and air quality, not a real map or measured data.
- NPC Intent Router: abstract branching network from input to intent/emotion to NPC response; no extra architectural claims, benchmark or functional simulation.
- University Management System: clean abstract modular/object structure; no invented database entities, features or actual UML claims.
- Online Chess Platform: abstract chessboard and paired connection lines; no playable board or matchmaking demo.
Project pages: breadcrumb/back, title, conceptual artwork, approved description, approved stack, link to next project. No fabricated GitHub repository links or extra project details.

## 5. Motion system

Motion is progressive enhancement. The site must remain usable without animation, WebGL or JavaScript. Avoid hiding content permanently if JS fails. Do not hijack native scrolling. Do not force users to wait for animations before reading or navigating.

| ID | Effect | Specification |
|---|---|---|
| M-01 | Hero entrance | 0.9s total target; title mask reveal, 0.10s stagger, power3.out, description subtle opacity/12px translate; once per entry; no blocking. |
| M-02 | Neural scene | Original Three.js point-cloud/network object; slowly rotates, pointer changes target angle subtly; visual links suggest neural structure; decorative, no real inference; responsive quality and fallback. |
| M-03 | Scroll narrative | Education line draws as it enters viewport; entries fade/translate 12–20px, once; normal page scroll, no pinned long sections. |
| M-04 | Section reveal | 0.5–0.7s, slight vertical movement, no repeated generic reveal on every element; prioritize important headings and project artwork. |
| M-05 | Project transition | 0.45–0.65s shared-image/title transition if supported; ordinary navigation otherwise; handle back and direct deep links. |
| M-06 | Hover/focus | 0.15–0.25s; underline/arrow movement and subtle image scaling on pointer devices; visible keyboard focus; no custom cursor. |
| M-07 | Language/menu | 0.2–0.3s; simple non-blocking transition; same route in new locale; accessible mobile menu, Escape closes, focus restored. |

Neural scene: use seeded positions, a small set of nodes and sparse edges; approximate 150–300 nodes desktop, lower on mobile, adjust after profiling. Use buffer geometry/Points/LineSegments rather than hundreds of DOM elements. Cap devicePixelRatio at ~1.5–2 based on profiling, pause when offscreen or document hidden, release GPU resources on teardown, handle WebGL errors with a local SVG fallback. Set canvas decorative aria-hidden and pointer events only if needed without blocking foreground controls. For touch use subtle autonomous motion or a static version; no forced dragging or gesture interception. Provide a discoverable localized pause/play control for ongoing animation. `prefers-reduced-motion` disables continuous motion and nonessential transitions by default; keep all content visible. On reduced motion use static SVG or a static render. Do not make unrelated sections dependent on one persistent 3D scene. This is a proposed performance-oriented simplification of earlier continuous morphing ideas.

## 6. Requirements baseline (local implementation authorized by kickoff)

FR-01 view approved hero/introduction; FR-02 view education; FR-03 view all six subjects; FR-04 view four project summaries and direct detail pages; FR-05 view all thirteen primary technologies and project-specific stack; FR-06 view competitions and hobbies; FR-07 view future direction; FR-08 use actual contact links and privacy; FR-09 switch EN/RU/KK from every main route with equivalent destination; FR-10 navigate via header/anchors/back and mobile menu; FR-11 view decorative hero and control ongoing animation or fallback.

NFR-01 responsive 320–1920px with no unintended overflow; NFR-02 usability (clear hierarchy, reliable navigation, visible controls); NFR-03 accessibility (target WCAG 2.2 AA, keyboard, focus, contrast, reduced motion, alt text); NFR-04 privacy (no app-level visitor tracking/collection, no private details, no secrets); NFR-05 security (HTTPS, safe links, no unsafe HTML or user input, dependency review); NFR-06 performance (target local production Lighthouse mobile performance >=90 on repeatable profile; target LCP <=2.5s and CLS <=0.1 in lab profile; defer/lazy-load visual effects; report actual measurements separately; no claim of field Core Web Vitals); NFR-07 maintainability (typed content, reusable components, documented commands, locked dependencies, translation key parity); NFR-08 dependability (static content works without JS, WebGL fallback, deep links and browser navigation, backup/rollback).

User stories (expand into full traceability matrix with a unique AC ID for each):
- US-01 visitor wants to understand the author. AC-01 Given home opens, When the page loads, Then the approved introduction, education and future direction are available.
- US-02 visitor wants to inspect learning. AC-02 Given homepage, When following the learning link, Then all six subjects and thirteen technologies are accessible.
- US-03 recruiter wants to inspect projects. AC-03 Given four project links, When opening each, Then the correct description and project stack are visible and back navigation works.
- US-04 multilingual visitor wants to read in their language. AC-04 Given any main route, When choosing EN/RU/KK, Then equivalent localized content opens and lang/metadata are correct.
- US-05 mobile/keyboard visitor wants to navigate. AC-05 Given a narrow screen or keyboard-only interaction, When using the menu and links, Then all content is reachable without clipping, traps or overflow.
- US-06 motion-sensitive visitor wants to read comfortably. AC-06 Given reduced motion or a manually paused scene, When browsing, Then decorative motion stops without hiding information.
- US-07 visitor wants to contact the author privately. AC-07 Given contact section, When selecting a contact, Then it opens the supplied destination and the privacy statement is accessible; no visitor data form or tracker is present.
- US-08 visitor wants reliable access. AC-08 Given unsupported WebGL or disabled JS, When opening a direct page URL, Then core content, ordinary links and a static hero remain usable.

Before implementation, create docs with more granular measurable ACs covering every FR/NFR, unique IDs, backlog priorities, risk register, content inventory, architecture, diagrams and wireframes. Map each acceptance criterion to at least one actual test. Decisions to document: static architecture vs server runtime; separate static locale routes vs runtime-only localization; progressive motion and fallback vs full WebGL experience.

## 7. Test plan (planned, not executed)

Use Playwright test code for functional and cross-browser checks; optionally use browser MCP for visual exploration; axe-core automated checks are not a substitute for manual accessibility testing. Suggested tests (add cases to cover all ACs):
1. Home loads in EN with approved hero and meaningful headings.
2. Education and all six subjects appear in each language.
3. All four project summaries and routes are correct in all languages.
4. Exactly the thirteen primary stack items appear, without proficiency claims.
5. Locale switching from home and all four project routes preserves context and returns correctly.
6. Localized title, description, lang and Kazakh glyph rendering; no untranslated essential keys.
7. Desktop navigation and anchor links.
8. Mobile menu open/close, focus and Escape.
9. Layouts at 320, 390, 768, 1024, 1440 px (and wider as needed); no overflow or clipped text; inspect screenshots in all three languages.
10. Keyboard-only navigation, skip link, visible focus.
11. axe-core critical/serious issues and manual contrast/alt checks.
12. Reduced motion and pause/play functionality.
13. WebGL unavailable, JS disabled and direct URL/refresh/back behavior.
14. GitHub and LinkedIn link targets and mailto value; privacy text; no contact form (N/A with justification).
15. Chromium, Firefox and WebKit runs or explicit unavailable status; manual Safari/device testing if possible.
16. Production build, console errors, missing assets and network requests; confirm no app analytics or tracking.
17. Lab performance and hero offscreen behavior; record environment and actual metrics, not invented numbers.
18. Public HTTPS deployment smoke test across all locales/routes/assets and mobile viewport; report hosting limitations.
19. Real manual user testing by another person; record tasks, feedback and resulting fixes only after it occurs.

Report PASS/FAIL/BLOCKED/NOT RUN/N/A truthfully. Save exact command output, relevant screenshots, defects and retests. Never mark planned checks as passed. Use the actual candidate commit hash; distinguish a local release candidate from an owner-approved public release.

## 8. Codex skills and workflow

Follow Section 0 for bootstrap, actual agent delegation, repository-local skills and MCP configuration. These tools are development capabilities, not runtime dependencies. Use local fallbacks if unavailable. Do not require Figma, paid services or a paid host.

Work in phases, save real evidence, report files changed, commands executed, findings and unresolved issues after each. Avoid one giant implementation prompt. Commit meaningful completed stages only; do not invent or backdate commit history. The owner must be able to explain the code. Do not fabricate review, tests, supervision, screenshots or reflection.

### Internal phase task briefs (orchestrator dispatches automatically; preserve real exchanges)

P1 — Planning: Read this brief and assignment. Create AGENTS.md, requirements/ACs, prioritized backlog for two iterations, content/privacy inventory, traceability skeleton. No website code yet. Report ambiguities without adding personal facts.

P2 — Design: Produce desktop/mobile wireframes, sitemap, editable Mermaid use-case/sequence and component diagrams, architecture, design tokens, motion spec, and at least two ADRs. Prepare translations and validate keys. Validate the design against this master brief and continue locally without an additional owner message; record final human translation review as pending if needed.

P3 — First implementation: Implement static Astro MVP, all approved content and localized routes, header/footer, four project detail pages, privacy, responsive styling. Use static conceptual art and static hero fallback first. Run build and basic checks. Preserve exact initial prompt and first usable output (commit/archive and screenshots). Do not add unsupported features or claims.

P4 — Second iteration: Implement cinematic design, project conceptual SVGs, neural hero with fallback, scroll story and transitions; preserve MVP functionality. Use browser screenshots to refine layout in each locale, desktop/mobile. Document actual changes and commit.

P5 — Testing/debugging: Run traceable tests, collect actual failures and diagnostics. Fix reproducible defects and rerun relevant tests. Document incomplete checks. Do not invent failures just to have debugging evidence.

P6 — Refactoring: Review dependency necessity, component boundaries, i18n parity, accessibility and animation cleanup. Make justified targeted changes, run regression checks, document trade-offs.

P7 — Independent review: In a fresh agent context, inspect actual repository against requirements, privacy/security, accessibility, maintainability and deployment constraints. Give findings with severity, file/line, reproduction and proposed change. Owner verifies, accepts/corrects/rejects based on evidence; if the assignment's review counts aren't met, report that honestly and seek real additional review, not fabricated decisions.

P8 — Release: Build and archive candidate, provide exact deploy instructions, record actual launch checks once owner deploys, assemble submission artifacts from real evidence. Do not block local packaging on missing human/hosting actions; mark drafts and pending checks explicitly. Draft reflection for owner review from actual work only. Do not invent URL, commit, dates, manual test or teacher approvals. Do not request or store hosting passwords.

## 9. Definition of done

All approved content present in all three locales, each page independently loadable over HTTPS after deployment, no unintended overflow, no broken essential links/assets, accessible controls and reduced-motion fallback, no fabricated facts or placeholder text, all required engineering evidence present or honest documented outstanding items. Final owner approval, real manual user test and teacher checkpoint evidence are not actions Codex can truthfully claim on its own. Prioritize completing required content/evidence and deployment over complex visual polish.

## Appendix A — Approved source content (Russian, verbatim in substance)

### Hero / Intro
**Даниел Абдурахманов**

Студент 3-го курса специальности «Информационные системы» в КБТУ. Специализируюсь на машинном обучении, глубоком обучении, NLP и проектировании LLM-систем. Создаю прикладные AI-решения — от обучения собственных моделей до их интеграции в реальные продукты.

### Education
- Казахстанско-Британский Технический Университет (КБТУ) — бакалавриат, «Информационные системы» (3-й курс).
- Гимназия №2 имени Шокана Уалиханова (г. Конаев) — выпуск 2024 года.

### Completed Subjects
- Object-Oriented Programming (Java) — принципы ООП, проектирование архитектуры и паттерны разработки; итоговый проект — система управления университетом.
- Machine Learning — классические алгоритмы машинного обучения, работа с данными и построение предиктивных моделей для бизнеса.
- Natural Language Processing (NLP) — обработка естественного языка, классификация интентов, анализ тональности и работа с языковыми моделями.
- Web Development — разработка клиент-серверных веб-приложений с использованием Django и Angular.
- Databases — проектирование реляционных баз данных, написание сложных запросов и администрирование в PostgreSQL.
- Competitive Programming (ICPC) — алгоритмы, структуры данных и оптимизация вычислений на C++.

### Projects & Skills
Основной стек: Python, C++, Java, TypeScript, PyTorch, LightGBM, FastText, Django, Angular, FastAPI, PostgreSQL, Unreal Engine, Git.

- **AlmatyNest** — ML-платформа для оценки и инвестиционного анализа недвижимости в Алматы. Прогнозирует выгодность покупки и сроки окупаемости жилья с учётом локации и данных о качестве воздуха. Стек: Python, LightGBM, FastAPI, Next.js.
- **NPC Intent Router (NIR)** — NLP-модуль для Unreal Engine, который определяет намерения и эмоциональный тон игрока в реальном времени. Работает локально на CPU с задержкой в миллисекунды без использования тяжёлых LLM, подбирая подходящие заранее прописанные реакции NPC. Стек: Python, NLP, Unreal Engine.
- **University Management System** — консольная система управления учебным процессом, спроектированная по стандартам ООП с применением классических паттернов проектирования. Стек: Java.
- **Online Chess Platform** — веб-приложение для игры в шахматы в реальном времени с системой аккаунтов и поддержкой онлайн-матчей. Стек: Python, Django, WebSockets, Angular.

### Achievements & Hobbies
- Соревнования: участник хакатона Decentraton, а также олимпиад по спортивному программированию ICPC и KBTU Open.
- Вне учёбы: увлекаюсь бегом, изучением китайского языка и разработкой модов для игр.

### Future Plans
Развитие в качестве ML / AI Engineer с фокусом на прикладные нейросетевые решения и обработку естественного языка. В перспективе рассматриваю переход в геймдев для разработки интеллектуальных систем поведения игровых персонажей (NPC AI).

### Contacts & Privacy Statement
- GitHub: https://github.com/XJoyken
- LinkedIn: https://www.linkedin.com/in/daniel-abdurakhmanov-44b630418/
- Email: daniel.abdurakhmanovx@gmail.com

Privacy Statement: Сайт носит исключительно информационный характер, не использует трекеры аналитики, не собирает и не хранит персональные данные посетителей.

Privacy implementation note: the author's statement refers to the website itself. Do not claim the hosting provider or linked external services never process technical data. Check actual hosting behavior and, if appropriate, propose a short transparent clarification for owner approval. Do not change the approved statement silently. The explicitly provided email is intended as a public contact; confirm before final publication if the owner changes that decision. No additional personal information may be included.

Translation note: use Daniel Abdurakhmanov as the proposed English spelling based on the supplied professional URL; ask the owner to verify name spelling in EN and KK during translation review. Keep project names, stack, competition names and course terminology consistent. Do not turn participation into awards or claims into independent benchmarks. The milliseconds description is owner-supplied, not an independently verified performance measurement. Preserve as supplied without adding numbers.
