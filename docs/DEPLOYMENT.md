# InfinityFree release runbook

Status: hosted at https://xjoyken.xo.je/ and retested after the owner uploaded hosting configuration. The historical release instructions and observations below are followed by the latest retest. The [human actions](HUMAN_ACTIONS.md) cover remaining evidence and submission.

## Reproduce the two-revision release

The application source is `5dc72cf64eb7b44a3dcc44c3f9aa67e703b87d45`; the owner-identified local hosting configuration is preserved at revision `6fe7510178c5cbadb56920a6574eb24511bf354e`. The configuration does not exist in the source revision. In a clean clone, check out the source and retrieve the configuration after building (the build can clear `dist`):

```sh
git checkout --detach 5dc72cf64eb7b44a3dcc44c3f9aa67e703b87d45
npm ci
PORTFOLIO_URL='https://xjoyken.xo.je' npm run build
git show 6fe7510178c5cbadb56920a6574eb24511bf354e:deployment/infinityfree/.htaccess > dist/.htaccess
shasum -a 256 dist/.htaccess
```

Expected SHA-256: `5f88a956b6a39ab5fc7de9f33332616e0f06bafb7e9af43f44b8c980df64d2ff`. The configuration matches the owner-identified local file; the remote bytes were not retrieved. A subsequent clean checkout reproduced the build and retrieved the configuration; see `evidence/clean-checkout/RESULTS.md` and its supporting logs.

## Prepare the exact static release

1. Start from approved website candidate `5dc72cf64eb7b44a3dcc44c3f9aa67e703b87d45` (tag `portfolio-release-candidate-5dc72cf`). The historical `submission/04_Demo.txt` is an older draft.
2. Sign in to the [InfinityFree client area](https://dash.infinityfree.com/) in your own browser, create a free hosting account if needed and select an available free subdomain. Use the exact assigned host without a `www.` prefix. Direct InfinityFree subdomains have a provider-managed TLS certificate. [Free hosting setup](https://www.infinityfree.com/) · [Free subdomain TLS](https://forum.infinityfree.com/t/why-ssl-doesnt-work-on-www-subdomains-and-other-free-subdomain-ssl-issues/116209/1)
3. From the source root, run the commands below with the assigned origin in place of the reserved example value. The origin supplies absolute canonical, Open Graph and alternate URLs. Build the matching upload archive after adding any owner-approved content changes and rerunning checks.

```sh
npm ci
PORTFOLIO_URL='https://portfolio.example.invalid' npm run build
git show 6fe7510178c5cbadb56920a6574eb24511bf354e:deployment/infinityfree/.htaccess > dist/.htaccess
npm run check
npm test
```

4. The build may remove `dist/.htaccess`. After every build, restore the configuration from the later revision to `dist/.htaccess` as shown above, and verify its SHA-256, and include the hidden file when packaging or uploading. This file is an exact copy of the local file identified by the owner as used for deployment; remote byte-for-byte equality has not been checked. Back up existing remote rules before replacing them. Run the browser and local lab checks from the [test plan](TEST_PLAN.md). Confirm `dist/index.html`, `dist/ru/index.html`, `dist/kk/index.html`, `dist/projects/almatynest/index.html`, and the `assets/` and `art/` folders exist. For upload, take the contents of `dist/`. Keep source, Git data, evidence, submission PDFs and archives local. Node runs on the build machine. InfinityFree only serves the generated files.

## Upload to the site's document root

1. In the client area, open the hosting account for this subdomain, select **File Manager**, and open that site's `htdocs`. Accounts with multiple sites may show `<selected-host>/htdocs`. Back up any existing site and its hidden `.htaccess` locally before changing it. [InfinityFree backup guide](https://forum.infinityfree.com/t/how-to-backup-your-website/49304)
2. Upload the files and folders *inside* `dist`, keeping their names and nesting. In File Manager, use **Upload** with the files and folder options. With FileZilla, use the host and credentials shown in the account's **FTP Details** and drag the extracted files and folders from the local pane into the selected site's `htdocs` in the remote pane. Keep credentials in the account/client and out of reports and captures. [InfinityFree upload methods](https://www.infinityfree.com/) · [FTP steps](https://forum.infinityfree.com/t/how-to-upload-files-with-ftp/49306)
3. Check that the dashboard shows `htdocs/index.html`, `htdocs/ru/index.html`, `htdocs/kk/index.html`, `htdocs/assets/site.css`, and the nested project and privacy directories. If a welcome page appears, check the selected document root and the host's directory index. Preserve a copy of any existing index before changing it. If an upload disappears, inspect the provider's limits and the transfer log. [Document roots and URL mapping](https://forum.infinityfree.com/t/redirected-to-infinityfree-404-error-page/49355) · [Upload limits](https://forum.infinityfree.com/t/file-size-and-upload-limits/49308)

## Verify and enforce HTTPS

Open the exact `https://` subdomain in a normal browser and verify that it loads with a valid certificate and renders local CSS, JavaScript and SVG artwork. Once HTTPS works, check the same path with `http://`. If a redirect is needed, use InfinityFree's document-root rewrite instructions. The example below fixes the target host to the selected subdomain. Replace `portfolio.example.invalid` with that host. Merge it into the site's `htdocs/.htaccess` while preserving required existing rules. Use 302 while testing and change to 301 after confirming an HTTP deep link reaches the matching HTTPS path without a loop. [InfinityFree HTTPS rewrite guide](https://forum.infinityfree.com/t/how-to-force-all-traffic-to-https/49322/1)

```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteCond %{HTTP:X-Forwarded-Proto} !^https$ [NC]
RewriteRule ^ https://portfolio.example.invalid%{REQUEST_URI} [R=302,L]
```

For an optional custom missing-page response, configure `ErrorDocument 404 /404.html` in the root `htdocs/.htaccess` and verify on an unknown path. If the host honors per-directory error rules, `htdocs/ru/.htaccess` can use `ErrorDocument 404 /ru/404/` and `htdocs/kk/.htaccess` can use `ErrorDocument 404 /kk/404/`. Test the response status, locale, and home link for each before keeping the rules. Record any provider redirect and corresponding status if the host takes precedence. [InfinityFree missing-page guidance](https://forum.infinityfree.com/t/redirected-to-infinityfree-404-error-page/49355)

## Hosted smoke test and evidence

Use a regular desktop browser with DevTools and a mobile browser or a narrow viewport. Keep **Network** open and preserve redirects while testing.

| Check | Evidence to capture after publication |
| --- | --- |
| HTTPS and redirect | Valid TLS for the assigned host, HTTP deep-link redirect, HTTPS final path, no mixed-content errors. |
| Every locale and detail route | Open `/`, `/ru/`, `/kk/`, the four `/projects/<slug>/` routes with each locale prefix, and all three `/privacy/` equivalents. Refresh each detail page, switch locale and use Back. |
| Text and assets | Verify actual Cyrillic and Kazakh characters, page language, title, description, canonical and alternates. Look for missing CSS, JS or SVG requests and inspect the console. |
| Mobile and keyboard | At 320 px and 390 px, open/close the menu, navigate to Projects, inspect a detail page, and use the locale switcher. Test Tab, Escape and visible focus. |
| Motion and degradation | Use pause/resume and the system's reduced-motion setting. Record what a fresh no-JavaScript browser reaches on the host and retest the site's static fallback locally. |
| Contact and privacy | Verify supplied destinations and the privacy statement. Inspect provider verification requests/cookies in a fresh session and keep them distinct from application behavior in the report. |
| Missing page | Check a deliberate missing path in every locale and record the final URL, response status and back-to-home behavior. |

InfinityFree documents a free-hosting browser challenge that requires JavaScript and cookies and can append a verification query parameter. First visits with JavaScript disabled can stop at that challenge even though the local static site remains readable without JavaScript. Command-line requests and social-preview crawlers can receive the challenge instead of the actual HTML. Use a browser for hosted checks and record any failed or unavailable verification. [InfinityFree browser security](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353)

The supplied privacy statement describes the application. For owner review after checking the live site, a possible additional sentence is “The hosting provider may use technical data and verification cookies to deliver and protect the site.” Approve and translate any addition before changing public copy. [InfinityFree privacy policy](https://www.infinityfree.com/privacy/) · [iFastNet privacy policy](https://ifastnet.com/privacy.php)

Once the smoke tests have run, record the URL, source commit, date/time and timezone, desktop/mobile screenshots, actual results and limitations in private `evidence/launch/`. Update [traceability](TRACEABILITY.md) and `submission/04_Demo.txt` based on that evidence.

## Rollback

Keep a dated copy of the previous verified `htdocs` tree, including its site-level `.htaccess`, plus its source commit and the newly uploaded archive. If the deployment fails, restore the previous tree and its redirect and error configuration. Remove files unique to the failed deployment after confirming the backups. Retest with a fresh browser, record which version is live, and keep both build archives local. For a first release with no prior portfolio, revert to the pre-upload site state or restore the local static candidate after fixing the upload or configuration. [InfinityFree backup guide](https://forum.infinityfree.com/t/how-to-backup-your-website/49304)

## Current hosted observation — 6 December 2026

The owner reports deployment at https://xjoyken.xo.je/ on 2026-12-06. A real Chromium session passed the provider challenge and compared served files to `5dc72cf`; details and limitations are in `evidence/launch/STATUS.md`. HTTP returned the site without redirecting, and unknown localized URLs led to InfinityFree's English 404. To correct these, inspect and back up the existing `htdocs/.htaccess`, then apply the HTTPS and optional 404 instructions above while preserving provider rules. Verify both redirect and error status in a fresh browser. No hosting configuration was changed by this audit.

## Hosting retest after owner upload — 6 December 2026

The owner confirmed upload of the hosting configuration. A subsequent browser test observed 301 redirection to HTTPS, preserved a project path and query, and received 200 for the three locale homes and three representative project routes. Missing URLs in all three prefixes returned the website's own English 404 with status 404. See `evidence/launch/hosting-retest/results.json`. The earlier local proposal uses 302 and has not been proven identical to the remote file; the owner subsequently identified the local deployed file; remote bytes were not retrieved.

## Preserved local hosting configuration

On 2026-12-06 the owner identified `dist/.htaccess` as the file used for deployment. Its exact bytes are preserved at `deployment/infinityfree/.htaccess` outside ignored `dist/` (SHA-256 `5f88a956b6a39ab5fc7de9f33332616e0f06bafb7e9af43f44b8c980df64d2ff`). The 301 and root ErrorDocument rules match observed production behavior, including preservation of the tested path and query. The server file has not been retrieved for byte-for-byte comparison. The earlier 302 sample `docs/infinityfree-htaccess.txt` is historical and superseded.
