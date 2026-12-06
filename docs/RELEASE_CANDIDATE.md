# Local release candidate

Approved website source commit: `5dc72cf64eb7b44a3dcc44c3f9aa67e703b87d45`, tag `portfolio-release-candidate-5dc72cf`. This document and the traceability update are release-preparation records and do not change the website.

Production directory: `/Users/daniel/Documents/3_course/SE/TSIS/dist/`

Upload archive: `/Users/daniel/Documents/3_course/SE/TSIS/submission/InfinityFree_5dc72cf_candidate.zip`

SHA-256: `c3208ec80bdf8bc62452be619829e7073f2b19b8aed81b38a8a23d75c0d446ce`. It contains 38 files, including 21 HTML pages, and was checked against every file in `dist/`. Evidence is in `evidence/release-candidate/`.

The assigned public origin is not yet known. This build uses relative alternate-language URLs and omits canonical and Open Graph URL tags. For absolute production metadata, rebuild from the same source with `PORTFOLIO_URL=https://YOUR-ASSIGNED-HOST npm run build`, then recreate and verify the upload archive. Until then, this archive is a deployable local candidate, and its checksum identifies this exact build only.

## Upload and verify

1. Sign in to InfinityFree and select the free subdomain and its document root. Back up any existing files and configuration first.
2. Extract the candidate ZIP locally. Upload its contents directly into that site's `htdocs`, preserving directories. `index.html`, `ru/`, `kk/`, `projects/`, `privacy/`, `assets/` and `art/` must appear directly inside `htdocs`. Upload neither the enclosing ZIP folder nor private source/evidence/submission files.
3. Open the assigned HTTPS URL in a browser. Check each language, direct project and privacy URLs, assets, navigation, mobile layout, the motion control and a missing URL. Capture the real URL, date, screenshots, failures and host-specific behavior under private `evidence/launch/`.
4. The local preview has a custom 404 handler. The host's response and status for missing URLs are unverified. If needed, use the 404 and HTTPS guidance in `docs/DEPLOYMENT.md` after inspecting existing host configuration.

## Manual participant checklist

Ask another person to complete these tasks without coaching. Record consent, device/browser, task outcomes, observations and any retest without unnecessary identifying details.

- Find Education and one project, open its detail page, then return.
- Switch EN/RU/KK and locate the contact and privacy statement.
- Use mobile navigation, keyboard Tab, visible focus, Enter and Escape.
- On desktop with WebGL, pause/resume the neural animation and scroll through its transition. Check reduced motion separately.
- Note unclear text, broken paths, layout issues and what was actually corrected.

Owner actions still required include teacher checkpoint evidence, translation/name and privacy review, real reviewer-finding dispositions, participant testing, InfinityFree account/subdomain and upload, hosted HTTPS verification, actual launch evidence and final submission preparation. Earlier PDFs and archives in `submission/` refer to `d4a7326` and remain drafts.

## Public deployment observation

The owner reported upload to https://xjoyken.xo.je/ on 6 December 2026. The served files correspond to this candidate, with only license-file line endings differing. See `evidence/launch/STATUS.md` for actual checks and remaining HTTP redirect and provider 404 limitations. No archive was re-uploaded during verification.
