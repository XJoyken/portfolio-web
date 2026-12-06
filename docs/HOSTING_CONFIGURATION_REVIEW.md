# InfinityFree configuration — owner action

The browser audit observed HTTP 200 without HTTPS redirection and InfinityFree's English 404 page. The proposed candidate rules are in [infinityfree-htaccess.txt](infinityfree-htaccess.txt). They are a local configuration proposal, not an uploaded file, and have not been tested on InfinityFree. They use the existing site 404 page at `/404.html`. The root rule does not promise localized 404 pages.

1. In FileZilla enable display of hidden files. Download and retain a backup of any current `htdocs/.htaccess`. Inspect and merge the proposed directives into that file, preserving existing provider and site rules. If no file exists, upload the proposed contents named exactly `.htaccess` into `htdocs`. Do not replace an existing configuration blindly.
2. Keep the temporary redirect as 302 during verification. Request `http://xjoyken.xo.je/projects/nir/?test=1` and check that the path and query survive to HTTPS without a loop. Some clients encounter the provider's challenge; use a normal browser and record the actual redirect chain.
3. Check `https://xjoyken.xo.je/`, `/ru/`, `/kk/` and a direct project route. Request a unique nonexistent URL and confirm the application error page and HTTP 404 status. Provider behavior may override ErrorDocument; record the actual result. If there is a loop or server error, restore the saved configuration.
4. Confirm the configuration upload to the assistant. Focused production retesting must occur after that actual confirmation. Existing production HTML, JS, CSS, art and ZIP remain unchanged.
