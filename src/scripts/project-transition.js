(() => {
  const root = document.documentElement;
  const supportsNavigationTransition = 'onpageswap' in window && 'onpagereveal' in window;

  function route(entry) {
    if (!entry?.url) return {};
    const { pathname, origin } = new URL(entry.url);
    const locale = /^\/(ru|kk)(?=\/|$)/.exec(pathname)?.[0] ?? '';
    const path = pathname.slice(locale.length);
    return {
      origin, locale, path,
      home: path === '/',
      slug: /^\/projects\/([a-z0-9-]+)\/$/.exec(path)?.[1],
    };
  }

  function motionBetween(from, to) {
    if (!from.origin || from.origin !== to.origin) return;
    if (from.locale !== to.locale) return from.path === to.path ? 'language' : undefined;
    if (from.home && to.slug || from.slug && to.home) return 'project';
    if (from.slug && to.slug && from.slug !== to.slug) return 'next-project';
  }

  function prepare(event, activation, incoming) {
    const transition = event.viewTransition;
    if (!transition) return;
    const from = route(activation?.from);
    const to = route(activation?.entry);
    const kind = !matchMedia('(prefers-reduced-motion: reduce)').matches && motionBetween(from, to);
    if (!kind) {
      transition.skipTransition();
      return;
    }

    let card;
    if (kind === 'project') {
      const slug = to.slug ?? from.slug;
      card = document.querySelector(`[data-project="${slug}"]`);
      const media = card?.querySelector?.('[data-project-art]');
      const bounds = media?.getBoundingClientRect();
      // A thumbnail beyond the visible viewport cannot travel into the other document.
      if (card && (!bounds || (bounds.bottom > 0 && bounds.top < window.innerHeight))) {
        card.setAttribute('data-project-transition', '');
      }
      if (incoming) card?.setAttribute('data-transition-arrival', '');
    }

    if (root) root.dataset.routeMotion = kind;
    const clear = () => {
      card?.removeAttribute('data-project-transition');
      card?.removeAttribute('data-transition-arrival');
      if (root) delete root.dataset.routeMotion;
    };
    transition.finished.then(clear, clear);
  }

  function playFallback(activation) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return;
    const from = route(activation?.from ?? { url: document.referrer });
    const to = route({ url: location.href });
    const kind = motionBetween(from, to);
    if (!kind) return;
    root.dataset.routeEntry = kind;
    // A stored document can be restored later. Its entry timeline should run only once.
    window.addEventListener('pagehide', () => delete root.dataset.routeEntry, { once: true });
  }

  function restoreOverview(activation) {
    if (activation?.navigationType !== 'traverse' || root?.dataset.page !== 'home' ||
      location.hash !== '#projects' || !Number.isFinite(history.state?.projectOverviewScroll)) return;
    window.scrollTo({ top: history.state.projectOverviewScroll, behavior: 'instant' });
  }

  window.addEventListener('pageswap', (event) => prepare(event, event.activation, false));
  window.addEventListener('pagereveal', (event) => {
    const activation = window.navigation?.activation;
    restoreOverview(activation);
    if (event.viewTransition) prepare(event, activation, true);
    else playFallback(activation);
  });
  if (supportsNavigationTransition) {
    window.addEventListener('pageshow', () => {
      requestAnimationFrame(() => restoreOverview(window.navigation?.activation));
    });
  }
  if (root && !supportsNavigationTransition) playFallback();
})();
