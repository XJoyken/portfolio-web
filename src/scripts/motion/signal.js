export function mountSignal(gsap, ScrollTrigger, compact = false, opening) {
  const svg = document.querySelector('[data-signal]');
  const markers = [...document.querySelectorAll('[data-signal-point]')];
  if (!svg || markers.length < 4) return () => {};

  const base = svg.querySelector('.signal-base');
  const trace = svg.querySelector('.signal-trace');
  const head = svg.querySelector('.signal-head');
  const bridge = svg.querySelector('.signal-bridge');
  const wake = svg.querySelector('.signal-wake');
  const field = document.querySelector('.opening .visual-field');
  const stage = field.closest('.hero-stage');
  const region = stage.parentElement;
  const education = document.querySelector('#education');
  const stackGroups = [...document.querySelectorAll('.stack-group')];
  const targets = markers.map((marker) => marker.classList.contains('contact-inlet') ? marker : marker.parentElement)
    .concat(stackGroups);
  const lastValues = new Array(targets.length);
  const state = { progress: 0 };
  let stops = [];
  let route = [];
  let arrivals = [];
  let running = true;
  let exit;
  let bridgeY;
  let bridgeLength;

  const clamp = (value) => Math.min(1, Math.max(0, value));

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
    exit = undefined;
    if (opening?.output && !opening.paused) {
      const bounds = field.getBoundingClientRect();
      const stageBounds = stage.getBoundingClientRect();
      const regionBounds = region.getBoundingClientRect();
      const relativeTop = bounds.top - stageBounds.top + bounds.height * opening.output.y;
      exit = {
        x: bounds.left - body.left + bounds.width * opening.output.x,
        minY: regionBounds.top - body.top + relativeTop,
        maxY: regionBounds.bottom - body.top - stageBounds.height + relativeTop,
        inset: (Number.parseFloat(getComputedStyle(stage).top) || 0) + relativeTop,
        band: education.getBoundingClientRect().top - body.top - 19,
        gutter: Math.max(8, first.x - (compact ? 14 : 23)),
      };
      bridgeY = undefined;
    }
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
    arrivals = stops.slice(0, -1).map(({ y }, index) => ({
      at: y, lead: index < 2 ? 14 : 10, spread: index < 2 ? 14 : 42,
    }));
    arrivals.push({ at: route.at(-1).time, lead: 65, spread: 65 });
    stackGroups.forEach((group) => {
      const rect = group.getBoundingClientRect();
      const offset = rect.left - body.left - gutter;
      const stagger = Math.min(100, offset * .06);
      arrivals.push({ at: rect.top - body.top + stagger, lead: 12, spread: 75 });
    });
  }

  function paintBridge(progress) {
    const { x, minY, maxY, inset, band, gutter } = exit;
    const y = Math.max(minY, Math.min(maxY, scrollY + inset));
    const first = stops[0];
    const blend = opening.output.blend;
    // Only the start can move while the stage is sticky. All other corners are
    // measured from the Education boundary and the timeline's real first node.
    if (bridgeY !== y) {
      const turn = Math.min(67, (band - y) * .67);
      const shoulder = x - turn;
      const path = `M${x} ${y} C${x - turn * .2} ${y + (band - y) * .65} ${shoulder + 28} ${band} ${shoulder} ${band}
        H${gutter + 20} Q${gutter} ${band} ${gutter} ${band + 20}
        V${first.y - 17} Q${gutter} ${first.y} ${first.x} ${first.y}`;
      bridge.setAttribute('d', path);
      wake.setAttribute('d', path);
      bridgeLength = bridge.getTotalLength();
      bridgeY = y;
    }
    const fraction = clamp((progress - .61) / .23);
    const distance = fraction * fraction * (3 - 2 * fraction + .18 * (fraction - 1));
    const tail = Math.min(distance, 34 / Math.max(1, bridgeLength));
    const fade = 1 - clamp((progress - .84) / .16);
    const point = bridge.getPointAtLength(bridgeLength * distance);
    bridge.style.strokeDasharray = `${distance} 1`;
    bridge.style.opacity = .52 * fade * blend;
    wake.style.strokeDasharray = `0 ${distance - tail} ${tail} 1`;
    wake.style.opacity = .8 * fade * blend * clamp(tail * 40);
    return point;
  }

  function paint() {
    if (!route.length) return;
    const first = route[0];
    const last = route.at(-1);
    const local = exit && opening.output && !opening.paused;
    const progress = opening?.progress ?? 0;
    const handingOff = local && progress < 1 && scrollY < opening.end + innerHeight * .35;
    const startTime = local ? route[1].time : first.time;
    const time = handingOff
      ? first.time + (route[1].time - first.time) * clamp((progress - .84) / .16)
      : startTime + (last.time - startTime) * state.progress;
    const next = route.findIndex((point) => point.time >= time);
    const index = next < 0 ? route.length - 1 : Math.max(1, next);
    const start = route[index - 1];
    const end = route[index];
    const ratio = (time - start.time) / (end.time - start.time);
    let x = start.x + (end.x - start.x) * ratio;
    let y = start.y + (end.y - start.y) * ratio;
    const distance = start.distance + end.length * ratio;
    trace.style.strokeDashoffset = (1 - distance / last.distance).toFixed(5);
    let opacity = local ? 1 : clamp(state.progress * 500);
    if (handingOff) {
      opacity = opening.output.blend;
      if (progress >= .55) {
        const point = paintBridge(progress);
        if (progress <= .84) ({ x, y } = point);
      }
    }
    if ((!handingOff || progress < .55) && bridge.hasAttribute('d')) {
      bridge.removeAttribute('d');
      wake.removeAttribute('d');
      bridgeY = undefined;
    }
    head.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    head.style.opacity = String(opacity);
    const arrivalTime = handingOff && progress < .84
      ? first.time - (opacity ? Math.hypot(first.x - x, first.y - y) : arrivals[0].spread)
      : time;
    arrivals.forEach(({ at, lead, spread }, i) => {
      const value = Math.round(clamp((arrivalTime - at + lead) / spread) * 100);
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
    if (opening) opening.paint = paint;
    tween = gsap.to(state, {
      progress: 1, ease: 'none', onUpdate: paint,
      scrollTrigger: {
        start: () => Math.max(0, (exit ? stops[1] : stops[0]).y - innerHeight * .65),
        end: () => Math.min(ScrollTrigger.maxScroll(window), stops.at(-1).y - innerHeight * .65),
        scrub: compact ? true : .24,
        onRefreshInit: measure,
        onRefresh: paint,
      },
    });
    paint();
  } else {
    if (typeof ResizeObserver === 'function') {
      observer = new ResizeObserver(measure);
      observer.observe(document.body);
    }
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
    if (opening) delete opening.paint;
    bridge.removeAttribute('d');
    wake.removeAttribute('d');
    targets.forEach((target) => target.style.removeProperty('--signal-arrival'));
    delete document.body.dataset.signalReady;
    delete svg.dataset.flowing;
    svg.setAttribute('hidden', '');
  };
}
