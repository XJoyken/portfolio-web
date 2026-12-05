export function mountSignal(gsap, ScrollTrigger, compact = false) {
  const svg = document.querySelector('[data-signal]');
  const markers = [...document.querySelectorAll('[data-signal-point]')];
  if (!svg || markers.length < 4) return () => {};

  const base = svg.querySelector('.signal-base');
  const trace = svg.querySelector('.signal-trace');
  const head = svg.querySelector('.signal-head');
  const stack = document.querySelector('#stack');
  const targets = markers.map((marker) => {
    if (stack?.contains(marker)) return stack;
    if (marker.classList.contains('contact-inlet')) return marker;
    return marker.parentElement;
  });
  const lastValues = new Array(markers.length);
  const state = { progress: 0 };
  let stops = [];
  let route = [];
  let running = true;

  function measure() {
    const body = document.body.getBoundingClientRect();
    stops = markers.map((marker) => {
      const rect = marker.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2 - body.left,
        y: rect.top + rect.height / 2 - body.top,
      };
    });
    const [first, second, subjects] = stops;
    const inlet = stops.at(-2);
    const terminal = stops.at(-1);
    const gutter = subjects.x;
    const step = Math.min(24, (subjects.y - second.y) / 4);
    const bend = Math.min(36, (terminal.y - inlet.y) * .65);
    const vertices = [
      first, second,
      { x: second.x, y: second.y + step },
      { x: gutter, y: second.y + step + Math.abs(second.x - gutter) },
      ...stops.slice(2, -1),
      { x: terminal.x - bend, y: inlet.y + 1 },
      { x: terminal.x, y: inlet.y + bend + 1 },
      terminal,
    ];
    route = vertices.map(({ x, y }, index) => {
      const previous = vertices[index - 1];
      const length = previous ? Math.hypot(x - previous.x, y - previous.y) : 0;
      return { x, y, length, distance: 0 };
    });
    for (let i = 1; i < route.length; i += 1) route[i].distance = route[i - 1].distance + route[i].length;
    const path = route.map(({ x, y }, index) => `${index ? 'L' : 'M'}${x},${y}`).join(' ');
    svg.setAttribute('viewBox', `0 0 ${body.width} ${body.height}`);
    base.setAttribute('d', path);
    trace.setAttribute('d', path);
  }

  function paint() {
    if (!route.length) return;
    const first = route[0];
    const last = route.at(-1);
    const y = first.y + (last.y - first.y) * state.progress;
    const next = route.findIndex((point) => point.y >= y);
    const index = next < 0 ? route.length - 1 : Math.max(1, next);
    const start = route[index - 1];
    const end = route[index];
    const ratio = (y - start.y) / (end.y - start.y || 1);
    const x = start.x + (end.x - start.x) * ratio;
    const distance = start.distance + end.length * ratio;
    trace.style.strokeDashoffset = (1 - distance / last.distance).toFixed(5);
    head.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    head.style.opacity = String(Math.min(1, state.progress * 500));
    stops.forEach((stop, i) => {
      const isTerminal = i === stops.length - 1;
      const spread = isTerminal ? 55 : targets[i] === stack ? (compact ? 195 : 260) : 42;
      const lead = isTerminal ? spread : 12;
      const value = Math.round(Math.min(1, Math.max(0, (y - stop.y + lead) / spread)) * 100);
      if (value === lastValues[i]) return;
      lastValues[i] = value;
      targets[i].style.setProperty('--signal-arrival', value / 100);
    });
  }

  measure();
    svg.removeAttribute('hidden');
  document.body.dataset.signalReady = '';
  let observer;
  let tween;
  if (gsap && ScrollTrigger) {
    svg.dataset.flowing = '';
    tween = gsap.to(state, {
      progress: 1, ease: 'none', onUpdate: paint,
      scrollTrigger: {
        start: () => Math.max(0, stops[0].y - innerHeight * .65),
        end: () => Math.min(ScrollTrigger.maxScroll(window), stops.at(-1).y - innerHeight * .65),
        scrub: compact ? true : .24,
        onRefreshInit: measure,
        onRefresh: paint,
      },
    });
    paint();
  } else {
    observer = new ResizeObserver(measure);
    observer.observe(document.body);
  }
  document.fonts?.ready.then(() => {
    if (!running) return;
    if (ScrollTrigger) ScrollTrigger.refresh();
    else measure();
  });

  return () => {
    running = false;
    observer?.disconnect();
    tween?.scrollTrigger.kill();
    tween?.kill();
    targets.forEach((target) => target.style.removeProperty('--signal-arrival'));
    delete document.body.dataset.signalReady;
    delete svg.dataset.flowing;
    svg.setAttribute('hidden', '');
  };
}
