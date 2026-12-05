# Portfolio architecture

The [master brief](MASTER_BRIEF.md) defines the route contract and the data allowed in a public build. `npm run build` uses Astro to produce directory-index HTML using one escaped TypeScript view layer. Each locale has a complete page tree, and ordinary anchors work with client scripts disabled when the static files are served directly. On InfinityFree, the separate provider browser challenge may require JavaScript before the HTML is served. Node, npm, Playwright and the source repository remain development tools. [Hosted behavior](DEPLOYMENT.md#hosted-smoke-test-and-evidence)

## Build and route boundaries

| Area | Interface and responsibility |
| --- | --- |
| Typed content | Approved Appendix A copy, translated UI and metadata, stable project IDs, ordered subjects, stack groups and three supplied contact links. Type checking and parity checks guard missing locale fields. |
| Route resolver | Locale, page kind and project ID produce one same-origin route. Empty prefix is English, with `/ru` and `/kk` for Russian and Kazakh. Project slugs remain identical across locales. |
| Static templates | Astro expands the route table through `getStaticPaths()`. The shared `Page.astro` shell composes localized metadata and semantic markup for home, project, privacy and error layouts. |
| Static assets | After rendering, the Astro integration combines the base and opening stylesheets and uses esbuild to emit local browser entries and split motion chunks into `dist/assets/`. Conceptual SVG artwork comes from `public/art/`. |
| Shared components | Masthead and language links, footer, project artwork, stack lists and the hero wrapper render the HTML visitors receive. |
| Asset boundary | Conceptual artwork and any verified local typeface travel with the site. The deployed artifact excludes evidence, reports, source, automation and credentials. |
| Client enhancements | A homepage-only WebGL2 renderer morphs four topologies from one GSAP ScrollTrigger timeline. Compact pages load a lightweight SVG scene after scrolling. Scoped editorial timelines animate section and project apertures. A separate script coordinates cross-document snapshots and CSS entry masks around native links. Static artwork and ordinary links remain available without enhancements. |
| Quality and release | Exercise the production build, verify same-origin page assets and native navigation, archive the inspected output and keep the previous working release for rollback. |

The [sitemap](diagrams/sitemap.mmd) expands to 18 main routes: six per locale. For English, the four project detail routes are `/projects/almatynest/`, `/projects/nir/`, `/projects/university-management-system/` and `/projects/online-chess-platform/`. Add the selected prefix to each for RU and KK. Privacy follows the same prefix. The build also emits `/404.html`, `/ru/404/` and `/kk/404/` with a way back to the appropriate homepage. Unknown URL handling stays with the host.

## Navigation and localization

The route descriptor drives each visible language link, so switching from a project or privacy page retains its page kind and project ID. On the homepage, the switcher updates the destination fragment to the current section when activated. Language links stay valid without that enhancement. Use stable locale-independent section IDs and EN, RU and KK labels, with `kk` as the document and link language code. [Navigation sequence](diagrams/navigation-sequence.mmd)

Global section links point to the same locale homepage and section when opened from a detail or privacy page. Each project offers a link back to the localized project collection and a forward link to the next project. The view-transition path records the current position in the browser's existing history entry when leaving an anchored project overview. Back restores that position before the incoming snapshot and after the browser finishes its fragment handling.

The [component diagram](diagrams/components.mmd) shows the split between source, build, host and browser. [ADR 001](decisions/001-static-output.md), [ADR 002](decisions/002-static-locale-routes.md) and [ADR 003](decisions/003-progressive-motion.md) record the decisions.

## Storage and failure policy

Publication requires only static HTML, CSS, script assets and artwork. The application uses neither a database nor visitor storage and makes no external requests before a visitor chooses an external contact link. A manual motion toggle may live in page memory. Honor the system preference each time a page initializes. The privacy statement covers this application. Provider behavior belongs in the deployment check and any proposed public clarification goes through owner approval.

A failed enhancement leaves static content, graphics and native navigation available. Refreshing and directly opening directory-index routes works independently of previous visits when the hosting configuration is correct. Roll back by restoring the complete previously verified static archive, maintaining route shape and matching content-hashed assets.
