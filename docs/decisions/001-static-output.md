# ADR 001 · Static output

Status: accepted for local implementation. Public deployment is a separate owner action.

The assignment requires ordinary static hosting on an InfinityFree subdomain and direct project URLs. Build static directory indexes and upload the complete production output to `htdocs`. Use the offline Node 26 builder with one escaped TypeScript view layer because this session cannot resolve the npm registry. The intended Astro adapter shares the route data and view layer. Installing its dependencies and verifying its build remain outstanding.

A server runtime could personalize results or process submissions, but the approved scope is an informational site with no user data handling. A static artifact is simple to inspect, archive and roll back. It duplicates layout markup between generated pages and requires a rebuild to change content. Verify direct URLs, case-sensitive paths, HTML and asset responses on the actual host when it becomes available.
