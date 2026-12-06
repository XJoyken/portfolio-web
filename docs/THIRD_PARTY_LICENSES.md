# Reuse and license inventory

This project's own source code and original SVG conceptual illustrations are licensed under the [MIT License](../LICENSE). All third-party packages are pinned in `package.json` and integrity-locked in `package-lock.json`.

## Runtime dependencies bundled into `dist/assets/`

| Package | Version | Role in portfolio | License |
| --- | --- | --- | --- |
| `three` | `0.187.0` | Desktop-only WebGL2 interactive neural network hero | MIT |
| `gsap` | `3.15.1` | ScrollTrigger choreography and editorial section reveals | Standard 'no charge' license (`https://gsap.com/standard-license`) |
| `lenis` | `1.3.30` | Global inertial wheel and trackpad scrolling synchronized with GSAP ticker | MIT |

Full license texts for the three runtime packages are emitted into `dist/assets/third-party-licenses.txt` during the build.

## Build, typing and verification dependencies (development only)

| Package | Version | Role in engineering workflow | License |
| --- | --- | --- | --- |
| `astro` | `7.4.14` | Static site generation (21 HTML documents across EN/RU/KK) | MIT |
| `typescript` | `6.0.3` | Strict static type checking for locale parity and routes | Apache-2.0 |
| `esbuild` | `0.28.2` | Bundling and code-splitting browser motion chunks | MIT |
| `playwright` | `1.65.2` | Cross-engine automated browser verification (Chromium, Firefox, WebKit) | Apache-2.0 |
| `axe-core` | `4.14.1` | Automated accessibility checks across all built pages | MPL-2.0 |
| `lighthouse` | `13.7.0` | Local mobile performance, LCP, CLS and accessibility audits | Apache-2.0 |

## Original visual and typographic assets

- **Conceptual SVG artwork (`public/art/*.svg`)**: Original project-authored conceptual vector graphics (`mark.svg`, `neural.svg`, `almatynest.svg`, `nir.svg`, `online-chess-platform.svg`, `university-management-system.svg`). No stock photos, scraped UI screenshots or copyrighted third-party images are included.
- **Typography**: System sans-serif font stack with full Cyrillic and Kazakh Unicode glyph support; no third-party font CDN requests are made at runtime.
