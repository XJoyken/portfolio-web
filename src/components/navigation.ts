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
        ${route.page === 'home' ? `<button type="button" class="motion-toggle" data-motion-toggle data-pause="${e(ui.pauseMotion)}" data-play="${e(ui.playMotion)}" aria-label="${e(ui.pauseMotion)}" hidden>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M12 2 22 12 12 22 2 12Z" fill="none" stroke="currentColor"/><path class="motion-pause" d="M10 8.5v7m4-7v7" fill="none" stroke="currentColor" stroke-width="1.5"/><path class="motion-play" d="M10 8.2 16 12l-6 3.8Z" fill="currentColor"/></svg><span class="motion-tooltip">${e(ui.pauseMotion)}</span>
        </button>` : ''}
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
          ${route.page === 'home' ? `
          <i class="signal-marker contact-inlet" data-signal-point aria-hidden="true"></i>
          <svg class="contact-terminal" viewBox="0 0 172 172" aria-hidden="true" focusable="false">
            <path class="terminal-orbit" d="M86 5 167 86 86 167 5 86Z M86 21 151 86 86 151 21 86Z"/>
            <path class="terminal-ticks" d="M86 0v10m0 152v10M0 86h10m152 0h10 M86 40v20m0 52v20M40 86h20m52 0h20"/>
            <path class="terminal-core" d="M86 55 117 86 86 117 55 86Z M86 69 103 86 86 103 69 86Z"/>
          </svg>
          <i class="contact-signal-end" data-signal-point aria-hidden="true"></i>` : ''}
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
