import { content, projects, stackGroups, type Locale, type StackGroup } from '../content/index.ts';
import { href } from '../i18n/routes.ts';
import { arrow, diagonal, escape as e, techList } from './html.ts';

function ruleHeading(id: string, heading: string) {
  return `<div class="section-heading">${id === 'education' ? '' : signalMarker}<h2 id="${id}-heading">${e(heading)}</h2><span class="heading-rule" aria-hidden="true"></span></div>`;
}

const signalMarker = '<i class="signal-marker" data-signal-point aria-hidden="true"></i>';

export function homePage(locale: Locale) {
  const copy = content[locale];
  const { ui } = copy;
  const education = copy.education.map(({ title, note, description }, index) => `
    <li class="education-entry">
      ${index === 0 ? `<svg class="education-rail" viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M1 0v100" vector-effect="non-scaling-stroke" pathLength="1"/>
        <path data-education-rail d="M1 0v100" vector-effect="non-scaling-stroke" pathLength="1"/>
      </svg>` : ''}
      <i class="education-signal-point" data-signal-point aria-hidden="true"></i>
      <p class="education-note">${e(note)}</p><h3>${e(title)}</h3><p>${e(description)}</p>
    </li>`).join('');
  const subjects = copy.subjects.map(({ title, description }) => `
    <li class="subject"><h3>${e(title)}</h3><p>${e(description)}</p></li>`).join('');
  const cards = projects.map(({ slug, title, stack, repository }, index) => {
    const project = copy.projects[slug];
    const path = href(locale, { page: 'project', slug });
    const featured = index < 2;
    const indexLabel = `<span class="project-index" aria-hidden="true"><span class="project-number">${String(index + 1).padStart(2, '0')}</span></span>`;
    return `<article data-project="${slug}" class="project-card ${featured ? 'featured' : 'secondary'}">
      ${featured ? `<div class="project-track" aria-hidden="true">${signalMarker}${indexLabel}</div>` : ''}
      <figure class="project-figure">
        <div class="project-window" data-project-art>
          <img src="/art/${slug}.svg" alt="${e(project.artAlt)}" width="800" height="480" loading="lazy" decoding="async">
        </div>
        <figcaption>${e(ui.conceptArt)}</figcaption>
      </figure>
      <div class="project-copy">
        ${featured ? '' : indexLabel}
        <h3 data-project-title><a href="${path}" data-project-link><span data-project-label>${e(title)}</span> ${arrow}</a></h3>
        <p>${e(project.description)}</p>
        ${techList(stack)}
        <a class="repository-link" href="${e(repository)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub · ${e(title)}">GitHub ${diagonal}</a>
      </div>
    </article>`;
  }).join('');
  const stack = (Object.entries(stackGroups) as [StackGroup, readonly string[]][]).map(([group, tags]) =>
    `<div class="stack-group"><h3>${e(ui.stackGroups[group])}</h3>${techList(tags, 'stack-technologies')}</div>`).join('');

  return `
    <div class="opening wrap" data-opening>
    <div class="hero-region">
    <div class="hero-stage">
    <section class="hero" aria-labelledby="hero-heading">
      <div class="hero-copy" data-hero-departure>
        <h1 id="hero-heading" data-hero-title>${e(copy.name)}</h1>
        <p class="intro" data-hero-intro>${e(copy.intro)}</p>
        <div class="hero-actions">
          <a class="button" href="#projects">${e(ui.projects)} ${arrow}</a>
          <a class="quiet-link" href="#contact">${e(ui.contact)}</a>
        </div>
      </div>
    </section>
    <div class="hero-visual" data-neural>
        <div class="visual-field">
          <img src="/art/neural.svg" width="720" height="620" alt="" fetchpriority="high" decoding="async">
          <canvas hidden aria-hidden="true"></canvas>
        </div>
        <button type="button" class="motion-toggle" data-motion-toggle data-pause="${e(ui.pauseMotion)}" data-play="${e(ui.playMotion)}" hidden>${e(ui.pauseMotion)}</button>
    </div>
    </div>
    </div>
    <section id="education" class="opening-education section" aria-labelledby="education-heading">
      ${ruleHeading('education', ui.education)}
      <ol class="education-list" role="list">${education}</ol>
    </section>
    </div>
    <section id="subjects" class="wrap section" aria-labelledby="subjects-heading">
      ${ruleHeading('subjects', ui.subjects)}
      <ul class="subjects" role="list">${subjects}</ul>
    </section>
    <section id="projects" class="wrap section project-section" aria-labelledby="projects-heading">
      ${ruleHeading('projects', ui.selectedProjects)}
      <div class="project-grid">${cards}</div>
    </section>
    <section id="stack" class="wrap section" aria-labelledby="stack-heading">
      ${ruleHeading('stack', ui.stack)}
      <div class="stack-grid">${stack}</div>
    </section>
    <section id="beyond" class="wrap section" aria-labelledby="beyond-heading">
      ${ruleHeading('beyond', ui.beyond)}
      <div class="beyond-grid">
        <article><h3>${e(ui.competitions)}</h3><p>${e(copy.competitions)}</p></article>
        <article><h3>${e(ui.hobbies)}</h3><p>${e(copy.hobbies)}</p></article>
      </div>
    </section>
    <section id="future" class="wrap section future" aria-labelledby="future-heading">
      ${ruleHeading('future', ui.future)}
      <p>${e(copy.future)}</p>
    </section>`;
}
