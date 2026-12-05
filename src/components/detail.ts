import { content, projects, type Locale } from '../content/index.ts';
import { href, type Route } from '../i18n/routes.ts';
import { arrow, diagonal, escape as e, techList } from './html.ts';

export function detailBody(locale: Locale, route: Exclude<Route, { page: 'home' }>) {
  const copy = content[locale];
  const { ui } = copy;
  const home = href(locale);
  if (route.page === 'project') {
    const projectIndex = projects.findIndex(({ slug }) => slug === route.slug);
    const project = projects[projectIndex];
    const next = projects[(projectIndex + 1) % projects.length];
    const { description, artAlt } = copy.projects[project.slug];
    return `
      <article class="wrap detail" data-project="${project.slug}">
        <nav class="breadcrumbs" aria-label="${e(ui.breadcrumbs)}">
          <a href="${home}#projects"><span aria-hidden="true">←</span> ${e(ui.allProjects)}</a>
        </nav>
        <h1 data-project-title>${e(project.title)}</h1>
        <figure class="project-figure detail-art">
          <div class="project-window" data-project-art>
            <img src="/art/${project.slug}.svg" alt="${e(artAlt)}" width="800" height="480" fetchpriority="high">
          </div>
          <figcaption>${e(ui.conceptArt)}</figcaption>
        </figure>
        <div class="detail-content">
          <div><p class="detail-description">${e(description)}</p><a class="repository-link" href="${e(project.repository)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub · ${e(project.title)}">GitHub ${diagonal}</a></div>
          <div data-project-stack><h2>${e(ui.projectStack)}</h2>${techList(project.stack)}</div>
        </div>
        <a class="next-project" href="${href(locale, { page: 'project', slug: next.slug })}">
          <span>${e(ui.nextProject)}</span><strong>${e(next.title)}</strong>${arrow}
        </a>
      </article>`;
  }
  const privacy = route.page === 'privacy';
  return `
    <article class="wrap detail prose-page">
      <nav class="breadcrumbs" aria-label="${e(ui.breadcrumbs)}"><a href="${home}"><span aria-hidden="true">←</span> ${e(ui.backHome)}</a></nav>
      <h1>${e(privacy ? ui.privacy : ui.notFoundTitle)}</h1>
      <p class="detail-description">${e(privacy ? copy.privacy : ui.notFoundMessage)}</p>
    </article>`;
}
