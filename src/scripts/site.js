if (typeof window !== 'undefined' && matchMedia('(any-hover: hover) and (any-pointer: fine)').matches) {
  import('./motion/inertial-scroll.js')
    .then(({ initInertialScroll }) => initInertialScroll())
    .catch(() => {});
}

const mobileMenu = document.querySelector('#mobile-menu');
mobileMenu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenu.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector('summary').focus();
  }
});
mobileMenu?.addEventListener('focusout', ({ relatedTarget }) => {
  if (mobileMenu.open && relatedTarget && !mobileMenu.contains(relatedTarget)) mobileMenu.open = false;
});
document.addEventListener('pointerdown', ({ target }) => {
  if (mobileMenu?.open && !mobileMenu.contains(target)) mobileMenu.open = false;
});
mobileMenu?.querySelectorAll('nav a').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = link.getAttribute('href').startsWith('#') ? document.getElementById(link.hash.slice(1)) : null;
    // WebKit may blur the summary before clicking a link. Keep the link visible through activation.
    window.setTimeout(() => {
      mobileMenu.open = false;
      if (section) {
        section.setAttribute('tabindex', '-1');
        section.focus({ preventScroll: true });
      }
    }, 0);
  });
});

if (document.documentElement.dataset.page === 'home') {
  let anchorScrollTimer;
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest?.('a[href^="#"]:not(.skip-link)');
    if (!anchor || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Scope CSS smoothing to the native anchor action. Initial deep links and
    // history restoration must position the document before the hero measures it.
    document.documentElement.dataset.smoothAnchor = '';
    clearTimeout(anchorScrollTimer);
    anchorScrollTimer = setTimeout(() => delete document.documentElement.dataset.smoothAnchor, 900);
  });

  const languageLinks = [...document.querySelectorAll('[data-locale]')];
  let anchorChangedAt = -Infinity;
  const syncAnchors = () => {
    const hash = window.location.hash;
    const target = document.getElementById(hash.slice(1));
    const safeHash = target?.matches('section[id], #contact, #main') ? hash : '';
    for (const link of languageLinks) link.hash = safeHash;
  };
  syncAnchors();
  window.addEventListener('hashchange', () => {
    anchorChangedAt = performance.now();
    syncAnchors();
  });
  const sections = [...document.querySelectorAll('main section[id], #contact')];
  for (const link of languageLinks) {
    link.addEventListener('click', () => {
      if (link.hasAttribute('aria-current')) return;
      const headerBottom = document.querySelector('.masthead').getBoundingClientRect().bottom;
      const anchor = sections.find((section) => `#${section.id}` === link.hash)?.getBoundingClientRect();
      if (anchor && (performance.now() - anchorChangedAt < 400 ||
        (anchor.top < headerBottom + innerHeight * .4 && anchor.bottom > headerBottom + 8))) return;
      const readingLine = headerBottom + (innerHeight - headerBottom) * .29;
      const reading = sections.findLast((section) => section.getBoundingClientRect().top <= readingLine);
      // In a long, manually scrolled page the old hash may refer to an earlier section.
      link.hash = reading?.id ?? (window.scrollY < 32 ? '' : link.hash);
    });
  }
  for (const link of document.querySelectorAll('[data-project-link]')) {
    link.addEventListener('click', (event) => {
      if (!('onpagereveal' in window) || !window.navigation || location.hash !== '#projects' ||
        event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      // Some engines reapply the hash on Back instead of restoring the position within it.
      history.replaceState({ ...history.state, projectOverviewScroll: window.scrollY }, '');
      history.scrollRestoration = 'manual';
    });
  }
}

if (document.documentElement.dataset.page === 'home') {
  const startMotion = () => import('./motion/index.js')
    .then(({ initMotion }) => initMotion())
    .catch(() => { /* The rendered SVG and static document remain available. */ });
  if ('requestIdleCallback' in window) window.requestIdleCallback(startMotion, { timeout: 1200 });
  else window.setTimeout(startMotion, 60);
}
