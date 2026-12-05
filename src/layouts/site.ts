import { content, locales, projects, type Locale } from '../content/index.ts';
import { href, type Route } from '../i18n/routes.ts';
import { escape as e } from '../components/html.ts';
import { header, contactFooter } from '../components/navigation.ts';
import { homePage } from '../components/home.ts';
import { detailBody } from '../components/detail.ts';

function metadata(locale: Locale, route: Route) {
  const { name, meta, ui, projects: localProjects } = content[locale];
  if (route.page === 'home') return [meta.homeTitle, meta.homeDescription];
  if (route.page === 'privacy') return [`${ui.privacy} · ${name}`, meta.privacyDescription];
  if (route.page === '404') return [`${ui.notFoundTitle} · ${name}`, meta.notFoundDescription];
  const project = projects.find(({ slug }) => slug === route.slug)!;
  return [`${project.title} · ${ui.projects} · ${name}`, localProjects[route.slug].description];
}

function publicOrigin() {
  if (!process.env.PORTFOLIO_URL) return '';
  const url = new URL(process.env.PORTFOLIO_URL);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('PORTFOLIO_URL must be the root HTTPS origin');
  }
  return url.origin;
}

export function pageParts(locale: Locale, route: Route) {
  const [title, description] = metadata(locale, route);
  const origin = publicOrigin();
  const path = href(locale, route);
  const isError = route.page === '404';
  const alternates = locales.map((language) => `<link rel="alternate" hreflang="${language}" href="${e(origin + href(language, route))}">`).join('\n    ');
  const head = `<meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#08090b">
    <meta name="description" content="${e(description)}">
    <title>${e(title)}</title>
    <meta property="og:type" content="website">
    <meta property="og:title" content="${e(title)}">
    <meta property="og:description" content="${e(description)}">
    ${isError ? '<meta name="robots" content="noindex">' : ''}
    ${origin && !isError ? `<link rel="canonical" href="${e(origin + path)}"><meta property="og:url" content="${e(origin + path)}">` : ''}
    ${alternates}
    <link rel="alternate" hreflang="x-default" href="${e(origin + href('en', route))}">
    <link rel="icon" href="/art/mark.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/assets/site.css">
    <script type="module" src="/assets/site.js"></script>
    ${route.page === 'home' || route.page === 'project' ? '<script async blocking="render" src="/assets/project-transition.js"></script>' : ''}`;
  const body = `${header(locale, route)}
    <main id="main" tabindex="-1">
      ${route.page === 'home' ? homePage(locale) : detailBody(locale, route)}
    </main>
    ${contactFooter(locale, route)}
    ${route.page === 'home' ? `<svg class="site-signal" data-signal hidden aria-hidden="true" focusable="false">
      <path class="signal-base"/><path class="signal-trace" pathLength="1"/>
      <path class="signal-bridge" pathLength="1"/><path class="signal-wake" pathLength="1"/>
      <g class="signal-head"><circle r="8"/><circle r="2.6"/></g>
    </svg>` : ''}`;
  return { head, body };
}

export function render(locale: Locale, route: Route) {
  const { head, body } = pageParts(locale, route);
  return `<!doctype html>
<html lang="${locale}" data-page="${route.page}">
  <head>
    ${head}
  </head>
  <body>
    ${body}
  </body>
</html>`;
}
