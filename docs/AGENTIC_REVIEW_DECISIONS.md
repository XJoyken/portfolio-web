# Independent review: owner decisions — final submission

The owner explicitly made the following decisions in the final submission instruction. Findings and exact recommendations remain unchanged in the preserved reviews.

| Recommendation | Owner decision and evidence |
| --- | --- |
| IR-01 primary: restore locked Astro build | Accepted. Astro production build and route checks restored; `evidence/code-review/04-restored-resolution.md`. |
| IR-02 mobile menu focus | Accepted. Focus exit and Escape behavior implemented and tested; same resolution evidence. |
| IR-03 traceability | Accepted. Results linked to acceptance criteria in `docs/TRACEABILITY.md`. |
| IR-04 TypeScript and route typing | Accepted. Strict compiler and route checks implemented. |
| IR-05 progressive transitions | Accepted. Native links and reduced-motion fallback retained. |
| FIR-02 two source revisions | Accepted. `docs/DEPLOYMENT.md` now pins both revisions and explains the post-build retrieval. Fresh-checkout execution remains unverified. |
| IR-01 optional offline generator | Rejected as an optional conditional suggestion: a second output pipeline can diverge and adds maintenance. |
| FIR-03 optional locale-specific 404 routing | Rejected for this release: shared English custom error page gives HTTP 404; added rules and retest complexity outweigh the edge-case benefit for now. The reviewer proposed it conditionally, not as a mandatory fix. |
| FIR-01 local no-JS vs provider challenge | Owner chooses to preserve the static application fallback and document the provider layer. This is consistent with the original recommendation, not a corrected recommendation. |
| FIR-04 possible stale pointer target | Unverified observation; no visual defect established and no change claimed. |

**Corrected-recommendation criterion:** no unequivocal owner-approved corrected recommendation is supported by the records. The visual language-switch diagnostic was corrected after a better test, but a corrected diagnostic is not necessarily a corrected implementation recommendation. This criterion remains PARTIAL and requires instructor assessment; no invented disagreement is claimed. Formal instructor supervision did not occur.

## Historical review context (proposals, not historical decisions)

# Independent agent review — owner decisions requested

The original reviewer independently reviewed historical candidate `1ade6ee`. Findings, reproduction and original recommendations are in `evidence/code-review/01-independent.md`; later technical status is in `evidence/code-review/04-restored-resolution.md` and current browser/build evidence. The classifications below are proposals only. They do not represent owner decisions.

| ID | Original recommendation and rationale | Relevant files and evidence | Actual implementation status | Proposed owner decision |
|---|---|---|---|---|
| IR-01 | Restore registry access, lock Astro, use it for the deployable build, validate generated routes, and retain the offline standalone generator as a named fallback **if still useful**. The candidate's documented build bypassed required Astro. | `package.json`, `package-lock.json`, `astro.config.mjs`, `scripts/site-assets.mjs`; `evidence/code-review/01-independent.md`, `04-restored-resolution.md`, `evidence/release-candidate/build.log`. | Astro is locked and the production build generated 21 pages. The current package scripts do not offer the old standalone generator as a separate offline build. | **Proposed accept** the Astro and verification recommendation. **Possible reasoned rejection of the optional offline fallback only:** a second unsupported build path adds maintenance and may diverge from the tested Astro output. The original recommendation was conditional, so ask the teacher whether declining that optional part counts as a “rejected suggestion.” No owner rejection has yet been made. |
| IR-02 | Close the mobile disclosure on focus exit while preserving normal focus and returning focus on Escape. The open overlay could remain after keyboard navigation. | `src/scripts/site.js`, `src/components/navigation.ts`, `tests/browser.test.mjs`; `evidence/code-review/01-independent.md`, `04-restored-resolution.md`, `evidence/motion-overhaul/header-motion-control/browser.log`. | Focus exit, Escape and link behavior implemented and browser-tested. | **Proposed accept**, pending owner verification. |
| IR-03 | Update the AC matrix against actual results and distinguish executed, blocked, hosted and participant checks. The frozen matrix said NOT RUN for already executed checks. | `docs/TRACEABILITY.md`, `docs/TEST_PLAN.md`; `evidence/code-review/01-independent.md`, `02-resolution.md`, production and participant records. | Matrix updated multiple times; current entries distinguish owner-reported testing and open hosted redirect/404 checks. | **Proposed accept**. A candidate for a corrected classification only if the owner can identify a genuine modification to the recommendation and explain it; a routine completed fix is not itself evidence of correcting a recommendation. |
| IR-04 | Add a locked compiler check and discriminate route types or explicitly narrow the detail route; keep parity checks. The old check ran only Node tests. | `scripts/typecheck.mjs`, `src/i18n/routes.ts`, `package.json`, `tests/`; `evidence/code-review/01-independent.md`, `04-restored-resolution.md`, `evidence/release-candidate/check.log`. | Strict TypeScript check and route typing implemented and passed locally. | **Proposed accept**, pending owner verification. |
| IR-05 | If retaining M-05, add and verify progressive cross-document transition with ordinary links, reduced-motion support, direct entry and Back. No transition existed in the reviewed candidate. | `src/scripts/project-transition.js`, `src/styles/site.css`, `tests/browser.test.mjs`; `evidence/code-review/01-independent.md`, `04-restored-resolution.md`, `evidence/motion-overhaul/`. | Progressive transition and browser navigation checks exist. Browser support and fallback differ by engine. | **Proposed accept**, pending owner verification of implementation and its limitations. |

Owner action: choose actual accepted, corrected and rejected decisions, give genuine reasons and evidence, and check with the instructor whether the conditional IR-01 option satisfies the rejected-suggestion category. No corrected or rejected disposition is asserted before the owner's decision.

## Final independent review — proposals for owner decision

The final source and owner-identified hosting configuration were reviewed independently. The exact prompt and complete final response are retained in `evidence/code-review/06-final-review-prompt.md` and `06-final-independent-review.md`. No recommendation was automatically implemented. FIR-01 was independently corroborated in `evidence/launch/production-2026-12-06/no-js-final-review.json`.

| ID | Genuine finding and recommendation | Actual status and trade-off | Proposed decision |
|---|---|---|---|
| FIR-01 | A fresh hosted visit with JavaScript disabled sees the InfinityFree challenge rather than the local static fallback. Record and investigate the provider limitation. | Reproduced with HTTP 200 and provider text. A hosting change may conflict with the InfinityFree requirement. | **Proposed accept** accurate documentation and investigate only if feasible. No alternative provider is approved. |
| FIR-02 | The documented checkout `5dc72cf` does not contain the hosting configuration added at `6fe7510`. Pin both revisions and provide a reproducible retrieval command. | Verified by `git cat-file`; documentation is defective. Fixing it does not require changing the deployed website. | **Proposed accept** the correction to documentation. It has not been implemented automatically. |
| FIR-03 | RU/KK missing paths receive the English 404; optionally consider localized error rules. | HTTP 404 and the custom page work. Localized configuration would add hosting rules and retesting. | **Proposed reject the optional per-locale configuration change** for this approved release because it changes an accepted host configuration for an edge case. The review itself makes this conditional; the owner must decide whether to accept this rationale and whether it counts as a rejected suggestion. |
| FIR-04 | A stale pointer target after pause/resume is possible; first reproduce it and change behavior only if perceptible and approved. | Code inspection identifies a possibility, not a reproduced visual defect. | **Proposed defer the code change**, not a rejection of the recommendation to verify. There is insufficient evidence to claim a defect or an owner rejection. |

### Evidence for a possible corrected assessment

The first independent visual review reported an unwanted Projects-to-Subjects language jump and recommended preserving the current readable section. The second review's coordinate-touch retest found that the locator-based probe itself scrolled the sticky header before the click; the coordinate gesture preserved `#projects`. See `evidence/motion-overhaul/after/cycle-1/independent/REVIEW.md` and `after/cycle-2/independent/REVIEW.md` under “Final locale refinement and retest”. This is a documented correction of the original diagnostic interpretation and verification method, not an owner-recorded decision or proof that every part of the initial recommendation was incorrect. The owner and instructor must decide whether this genuine correction meets the rubric's “corrected suggestion” category. Do not claim the category complete merely from this proposal.
