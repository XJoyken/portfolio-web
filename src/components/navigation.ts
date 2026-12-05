import { contacts, content, locales, type Locale } from '../content/index.ts';
import { href, languageNames, type Route } from '../i18n/routes.ts';
import { diagonal, escape as e, mark } from './html.ts';

export function header(locale: Locale, route: Route) {
  const { name, ui } = content[locale];
  const home = href(locale);
  const base = route.page === 'home' ? '' : home;
  const items = [
    [ui.learning, 'education'], [ui.projects, 'projects'], [ui.stack, 'stack'], [ui.contact, 'contact'],
  ].map(([label, section]) => `<a href="${base}#${section}">${e(label)}</a>`).join('');
  const switcher = locales.map((language) => `
    <a data-locale href="${href(language, route)}" hreflang="${language}" lang="${language}" aria-label="${language.toUpperCase()} · ${languageNames[language]}"${locale === language ? ' aria-current="page"' : ''}>${language.toUpperCase()}</a>`).join('');
  return `
    <a class="skip-link" href="#main">${e(ui.skip)}</a>
    <header class="masthead">
      <div class="wrap masthead-inner">
        <a class="identity" href="${home}">${mark}<span>${e(name)}</span></a>
        <nav class="desktop-nav" aria-label="${e(ui.navigation)}">${items}</nav>
        <nav class="language-nav" aria-label="${e(ui.language)}">${switcher}</nav>
        <details class="mobile-menu" id="mobile-menu">
          <summary aria-label="${e(ui.menu)}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16"/><path d="M4 16h16"/></svg></summary>
          <nav aria-label="${e(ui.navigation)}">${items}</nav>
        </details>
      </div>
    </header>`;
}

export function contactFooter(locale: Locale, route: Route) {
  const { ui } = content[locale];
  const links = [
    ['GitHub', contacts.github],
    ['LinkedIn', contacts.linkedin],
    [ui.email, `mailto:${contacts.email}`],
  ].map(([label, url]) => `<a href="${e(url)}">${e(label)} ${diagonal}</a>`).join('');
  return `
    <footer id="contact" class="footer">
      <div class="wrap">
        <div class="footer-main">
          <h2>${e(ui.contact)}</h2>
          <div class="contact-links">${links}</div>
        </div>
        <div class="footer-bottom">
          <a class="footer-home" href="${href(locale)}${route.page === 'home' ? '#main' : ''}" aria-label="${e(ui.home)}">${mark}</a>
          <a href="${href(locale, { page: 'privacy' })}">${e(ui.privacy)}</a>
        </div>
      </div>
    </footer>`;
}
