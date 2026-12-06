# Independent review: owner decisions — final submission

The owner explicitly made the following decisions in the final submission instruction. Findings and exact recommendations remain unchanged in the preserved reviews.

| Recommendation | Owner decision and evidence |
| --- | --- |
| IR-01 primary: restore locked Astro build | Accepted. Astro production build and route checks restored; `evidence/code-review/04-restored-resolution.md`. |
| IR-02 mobile menu focus | Accepted. Focus exit and Escape behavior implemented and tested; same resolution evidence. |
| IR-03 traceability | Accepted. Results linked to acceptance criteria in `docs/TRACEABILITY.md`. |
| IR-04 TypeScript and route typing | Accepted. Strict compiler and route checks implemented. |
| IR-05 progressive transitions | Accepted. Native links and reduced-motion fallback retained. |
| FIR-02 two source revisions | Accepted. `docs/DEPLOYMENT.md` now pins both revisions and explains the post-build retrieval. A clean checkout reproduced the build and retrieved the configuration; see `evidence/clean-checkout/RESULTS.md` and its logs. |
| IR-01 optional offline generator | Rejected as an optional conditional suggestion: a second output pipeline can diverge and adds maintenance. |
| FIR-03 optional locale-specific 404 routing | Rejected for this release: shared English custom error page gives HTTP 404; added rules and retest complexity outweigh the edge-case benefit for now. The reviewer proposed it conditionally, not as a mandatory fix. |
| FIR-01 local no-JS vs provider challenge | Owner chooses to preserve the static application fallback and document the provider layer. This is consistent with the original recommendation, not a corrected recommendation. |
| FIR-04 possible stale pointer target | Unverified observation; no visual defect established and no change claimed. |

**Corrected-recommendation criterion:** no unequivocal owner-approved corrected recommendation is supported by the records. The visual language-switch diagnostic was corrected after a better test, but a corrected diagnostic is not necessarily a corrected implementation recommendation. This criterion remains PARTIAL and requires instructor assessment; no invented disagreement is claimed. Formal instructor supervision did not occur.

## Findings, evidence and implementation history

The exact recommendations and rationale remain in the independent review records. The following describes the engineering history rather than earlier, superseded decision proposals.

| ID | Original finding and recommendation | Implementation or current outcome | Evidence |
| --- | --- | --- | --- |
| IR-01 | The documented production build bypassed required Astro. Restore the locked Astro build and validate generated output; an offline generator was suggested only if useful. | Astro and output verification were restored. The owner declined the conditional second generator because two pipelines can diverge and increase maintenance. | `evidence/code-review/01-independent.md`, `04-restored-resolution.md`; `package.json` and `package-lock.json`. |
| IR-02 | Mobile menu could remain open when keyboard focus left. Close on focus exit and return focus on Escape. | Focus exit, Escape and link behavior were implemented and tested. | `src/scripts/site.js`, `tests/browser.test.mjs`, `04-restored-resolution.md`. |
| IR-03 | The traceability matrix did not reflect executed checks. Update each criterion from actual results. | Results and later hosted and participant evidence are distinguished in `docs/TRACEABILITY.md`. | `01-independent.md`, `02-resolution.md`, `docs/TRACEABILITY.md`. |
| IR-04 | The check command did not validate TypeScript; route types did not exclude the home case. Add compiler validation and narrow the route types. | Strict type and route checks were implemented. | `scripts/typecheck.mjs`, `src/i18n/routes.ts`, `04-restored-resolution.md`. |
| IR-05 | Requested project transition was absent. Add a progressive transition that preserves ordinary navigation and reduced motion. | Progressive transitions were implemented with native link fallback. Browser support varies. | `src/scripts/project-transition.js`, `tests/browser.test.mjs`, `04-restored-resolution.md`. |
| FIR-01 | Fresh hosted no-JavaScript visitors reach the provider challenge; distinguish local fallback from hosted access. | Owner retained the local application fallback and documented the provider limitation, consistent with the reviewer's recommendation. | `06-final-independent-review.md`, `evidence/launch/production-2026-12-06/no-js-final-review.json`. |
| FIR-02 | Checking out the deployed application source alone cannot supply the later hosting configuration. Pin both revisions and describe retrieval. | The owner accepted the documentation correction; the runbook now identifies both revisions and a retrieval command. A subsequent clean checkout reproduced the build and retrieved the matching local configuration; see `evidence/clean-checkout/RESULTS.md`. | `docs/DEPLOYMENT.md`, hosting configuration commit `6fe7510`. |
| FIR-03 | Russian and Kazakh missing paths show the English 404. Optionally evaluate localized rules, otherwise document the limitation. | Owner declined the optional rules for this release. The shared page returns HTTP 404. | `06-final-independent-review.md`, `evidence/launch/hosting-retest/results.json`. |
| FIR-04 | Pointer target may be stale after a pause and resume. Reproduce first, changing it only if perceptible and approved. | Source-inspection observation only; no visual defect was reproduced and no implementation is claimed. | `06-final-independent-review.md`. |

An earlier independent visual critique reported a language-switch jump. A subsequent coordinate-based retest identified an automation-side scroll and preserved `#projects`; see `evidence/motion-overhaul/after/cycle-1/independent/REVIEW.md` and `after/cycle-2/independent/REVIEW.md`. This is a corrected diagnosis, but it is not established as a corrected recommendation under the assignment rubric.
