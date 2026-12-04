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
  const languageLinks = [...document.querySelectorAll('[data-locale]')];
  const syncAnchors = () => {
    const hash = window.location.hash;
    const target = document.getElementById(hash.slice(1));
    const safeHash = target?.matches('section[id], #contact, #main') ? hash : '';
    for (const link of languageLinks) link.hash = safeHash;
  };
  syncAnchors();
  window.addEventListener('hashchange', syncAnchors);
}

if (document.documentElement.dataset.page === 'home') {
  const startMotion = () => import('./motion/index.js')
    .then(({ initMotion }) => initMotion())
    .catch(() => { /* The rendered SVG and static document remain available. */ });
  if ('requestIdleCallback' in window) window.requestIdleCallback(startMotion, { timeout: 1200 });
  else window.setTimeout(startMotion, 60);
}
