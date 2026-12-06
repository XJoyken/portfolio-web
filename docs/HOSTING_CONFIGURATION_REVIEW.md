> Historical proposal below. The owner-identified deployment file has since been copied exactly from `dist/.htaccess` to `deployment/infinityfree/.htaccess`. Use the preserved 301 file and the build instructions in `docs/DEPLOYMENT.md`. Remote byte-for-byte verification was not performed.

# InfinityFree configuration — owner action

The browser audit observed HTTP 200 without HTTPS redirection and InfinityFree's English 404 page. The proposed candidate rules are in [infinityfree-htaccess.txt](infinityfree-htaccess.txt). They are a local configuration proposal, not an uploaded file, and have not been tested on InfinityFree. They use the existing site 404 page at `/404.html`. The root rule does not promise localized 404 pages.

1. In FileZilla enable display of hidden files. Download and retain a backup of any current `htdocs/.htaccess`. Inspect and merge the proposed directives into that file, preserving existing provider and site rules. If no file exists, upload the proposed contents named exactly `.htaccess` into `htdocs`. Do not replace an existing configuration blindly.
2. Keep the temporary redirect as 302 during verification. Request `http://xjoyken.xo.je/projects/nir/?test=1` and check that the path and query survive to HTTPS without a loop. Some clients encounter the provider's challenge; use a normal browser and record the actual redirect chain.
3. Check `https://xjoyken.xo.je/`, `/ru/`, `/kk/` and a direct project route. Request a unique nonexistent URL and confirm the application error page and HTTP 404 status. Provider behavior may override ErrorDocument; record the actual result. If there is a loop or server error, restore the saved configuration.
4. Confirm the configuration upload to the assistant. Focused production retesting must occur after that actual confirmation. Existing production HTML, JS, CSS, art and ZIP remain unchanged.

## Owner upload and focused production retest

The owner confirmed an `htdocs/.htaccess` upload. Chromium retesting on 2026-12-06 at 12:02 UTC observed a 301 HTTP→HTTPS redirect, preserved a project path and query, HTTP 200 for all three home routes and three representative project routes, and the website's own English 404 with HTTP 404 for missing paths in each locale. No redirect loop or page-level JavaScript error was observed in those checks. Detailed response chains are in `evidence/launch/hosting-retest/results.json`.

The previous local proposal uses 302, while the live redirect is 301. The remote file contents were not obtained. The proposal remains preserved as a historical candidate and is not asserted to be the deployed configuration. An exact copy of the current `htdocs/.htaccess` still needs to be downloaded from the hosting account and preserved privately for reproducibility. Existing provider rules must be preserved.

## Preserved owner-identified file

Exact local copy: `deployment/infinityfree/.htaccess` (SHA-256 `5f88a956b6a39ab5fc7de9f33332616e0f06bafb7e9af43f44b8c980df64d2ff`). The observed 301 redirect, project path/query and root custom 404 behavior are consistent with its rules. RU and KK missing URLs use the root English error page. Copy this file into `dist/.htaccess` after future builds and include hidden files in the deployment. No assertion of remote byte-for-byte equality is made.
