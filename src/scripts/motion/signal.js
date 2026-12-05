export function mountSignal(gsap, ScrollTrigger, compact = false) {
  const svg = document.querySelector('[data-signal]');
  const markers = [...document.querySelectorAll('[data-signal-point]')];
  if (!svg || markers.length < 4) return () => {};

  const base = svg.querySelector('.signal-base');
  const trace = svg.querySelector('.signal-trace');
  const head = svg.querySelector('.signal-head');
  const stackGroups = [...document.querySelectorAll('.stack-group')];
  const targets = markers.map((marker) => marker.classList.contains('contact-inlet') ? marker : marker.parentElement)
    .concat(stackGroups);
  const lastValues = new Array(targets.length);
  const state = { progress: 0 };
  let stops = [];
  let route = [];
  let arrivals = [];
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
    // Give the turn across the footer its own scroll distance.
    const finale = compact ? 54 : 116;
    const vertices = [
      first, second,
      { x: second.x, y: second.y + step },
      { x: gutter, y: second.y + step + Math.abs(second.x - gutter) },
      ...stops.slice(2, -1),
      { x: terminal.x - bend, y: inlet.y, time: inlet.y + finale },
      { x: terminal.x, y: inlet.y + bend, time: inlet.y + bend + finale },
      { ...terminal, time: terminal.y + finale },
    ];
    route = vertices.map(({ x, y, time = y }, index) => {
      const previous = vertices[index - 1];
      const length = previous ? Math.hypot(x - previous.x, y - previous.y) : 0;
      return { x, y, time, length, distance: 0 };
    });
    for (let i = 1; i < route.length; i += 1) route[i].distance = route[i - 1].distance + route[i].length;
    const path = route.map(({ x, y }, index) => `${index ? 'L' : 'M'}${x},${y}`).join(' ');
    svg.setAttribute('viewBox', `0 0 ${body.width} ${body.height}`);
    base.setAttribute('d', path);
    trace.setAttribute('d', path);
    arrivals = stops.slice(0, -1).map(({ y }) => ({ at: y, lead: 10, spread: 42 }));
    arrivals.push({ at: route.at(-1).time, lead: 65, spread: 65 });
    stackGroups.forEach((group) => {
      const rect = group.getBoundingClientRect();
      const offset = rect.left - body.left - gutter;
      const stagger = Math.min(100, offset * .06);
      arrivals.push({ at: rect.top - body.top + stagger, lead: 12, spread: 75 });
    });
  }

  function paint() {
    if (!route.length) return;
    const first = route[0];
    const last = route.at(-1);
    const time = first.time + (last.time - first.time) * state.progress;
    const next = route.findIndex((point) => point.time >= time);
    const index = next < 0 ? route.length - 1 : Math.max(1, next);
    const start = route[index - 1];
    const end = route[index];
    const ratio = (time - start.time) / (end.time - start.time);
    const x = start.x + (end.x - start.x) * ratio;
    const y = start.y + (end.y - start.y) * ratio;
    const distance = start.distance + end.length * ratio;
    trace.style.strokeDashoffset = (1 - distance / last.distance).toFixed(5);
    head.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    head.style.opacity = String(Math.min(1, state.progress * 500));
    arrivals.forEach(({ at, lead, spread }, i) => {
      const value = Math.round(Math.min(1, Math.max(0, (time - at + lead) / spread)) * 100);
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
