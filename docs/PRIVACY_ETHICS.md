# Privacy and ethical risk assessment

## 1. Oversharing and data minimization

The public website publishes only the owner's approved profile from Appendix A (education, six completed subjects, four engineering projects, thirteen primary technologies, competition participation, hobbies, career direction and professional links). High-risk personal identifiers — home address, phone number, national ID, grades, official documents, portrait photos and private credentials — are strictly omitted.

Contact is provided through explicit outbound links (GitHub, LinkedIn and a dedicated public portfolio email via `mailto:`) rather than a server-backed contact form. The application itself contains no analytics, tracking scripts, databases, visitor accounts, uploads or client-side personal data storage. No external requests are initiated before a visitor clicks a contact or repository link.

## 2. Copyright and licensing

All text, code and conceptual SVG artwork (`public/art/*.svg`) were authored specifically for this project without copying third-party templates, photographs or copyrighted visual assets. Reused open-source packages are pinned in `package.json`, integrity-locked in `package-lock.json`, and documented with their exact licenses in `docs/THIRD_PARTY_LICENSES.md` and `dist/assets/third-party-licenses.txt`. The project's own source code is released under the MIT License (`LICENSE`). No third-party portraits or private data about other individuals are published; the independent manual tester (Alexandr) is credited by first name only with consent and without identifying metadata.

## 3. False claims and visual integrity

- All biographical details, student year, school graduation year (2024), technology stacks and future career plans adhere strictly to Appendix A and were reviewed and confirmed by the owner (`docs/OWNER_CONFIRMATIONS.md`).
- Competitions (Decentraton, ICPC, KBTU Open) are phrased strictly as participation without invented rankings or awards.
- Project capabilities are clearly separated from portfolio website functionality. The NIR millisecond-latency description is owner-supplied source context rather than an independent website benchmark.
- All four project visuals are original abstract illustrations explicitly labeled as conceptual illustrations (*Conceptual illustration / Концептуальная иллюстрация / Тұжырымдамалық иллюстрация*) so they cannot be mistaken for live application screenshots.

## 4. Bias and hallucination risk in AI-generated text

Because AI coding assistants (OpenAI Codex) assisted with drafting translations, layout copy and documentation, there is an inherent risk of hallucinated achievements, inflated marketing claims, awkward phrasing or cultural/terminological bias — especially in Kazakh and English translations. This risk was mitigated by:

- locking all personal facts to a single owner-authored source of truth (Appendix A in `docs/MASTER_BRIEF.md`);
- enforcing strict TypeScript schema parity across `src/content/en.ts`, `src/content/ru.ts` and `src/content/kk.ts`;
- conducting explicit human owner review of all three language versions, name spellings, school names and technical terminology before publication.

## 5. Account security and hosting boundaries

The portfolio intentionally implements **no authentication** and stores **no restricted content**, eliminating credential-storage and session-hijacking attack surfaces in the application. Operational credentials (InfinityFree control panel, FTP credentials, GitHub tokens and personal account passwords) are strictly excluded from the repository, deployment tree, logs and submission archives.

The live site is served over HTTPS with an active HTTP-to-HTTPS `301` redirect via `.htaccess`. At the hosting layer, InfinityFree's free-tier browser verification (`aes.js` / `?i=1`) was observed using JavaScript and a technical cookie before delivering HTML on a fresh visit, and returning a JavaScript-required message when JavaScript is disabled (`evidence/launch/production-2026-12-06/no-js-final-review.json`). This is a documented provider-level behavior distinct from the static application, whose local no-JavaScript fallback was verified independently. Any future addition describing provider cookies inside the public privacy page remains a separate owner decision.
