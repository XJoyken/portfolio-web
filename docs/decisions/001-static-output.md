# ADR 001 · Static output

Status: accepted and verified locally; the owner subsequently deployed the static output to InfinityFree on 2026-12-06. See `docs/DEPLOYMENT.md` for hosted evidence and the two release revisions.

The assignment calls for ordinary static hosting on an InfinityFree subdomain and direct project URLs. Astro now builds static directory indexes from one escaped TypeScript view layer. The project preserves an earlier dependency-free Node prototype from the period when registry DNS was unavailable. Once access returned, Astro used the same route descriptors and page parts, and the restored build produced 21 HTML documents in `dist/`.

The deployment unit is the full generated tree under `dist/`. An Astro build hook copies the local CSS and bundles browser scripts with esbuild. Node and npm stay on the build machine.

A server runtime could personalize results or process submissions. The approved informational site needs neither behavior. A static artifact is simple to inspect, archive and roll back. It duplicates layout markup between generated pages and requires a rebuild to change published content. Verify direct URLs, filename case, HTML and asset responses on the actual host before marking hosting checks complete. References: [Astro static output documentation](https://docs.astro.build/en/reference/configuration-reference/#output) and `docs/DEPLOYMENT.md`.
