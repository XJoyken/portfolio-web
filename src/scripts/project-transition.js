(() => {
  const route = (entry) => {
    if (!entry?.url) return {};
    const { pathname } = new URL(entry.url);
    const prefix = /^\/(ru|kk)(?=\/|$)/.exec(pathname)?.[0] ?? '';
    const path = pathname.slice(prefix.length);
    return {
      prefix,
      home: path === '/',
      slug: /^\/projects\/([a-z0-9-]+)\/$/.exec(path)?.[1],
    };
  };

  function prepare(event, activation) {
    const transition = event.viewTransition;
    if (!transition) return;
    const from = route(activation?.from);
    const to = route(activation?.entry);
    const slug = from.home ? to.slug : to.home ? from.slug : undefined;
    const card = slug && from.prefix === to.prefix && !matchMedia('(prefers-reduced-motion: reduce)').matches
      ? document.querySelector(`[data-project="${slug}"]`)
      : null;
    if (!card) {
      transition.skipTransition();
      return;
    }
    card.setAttribute('data-project-transition', '');
    const clear = () => card.removeAttribute('data-project-transition');
    transition.finished.then(clear, clear);
  }

  window.addEventListener('pageswap', (event) => prepare(event, event.activation));
  window.addEventListener('pagereveal', (event) => prepare(event, window.navigation?.activation));
})();
