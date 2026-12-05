import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const svgNS = 'http://www.w3.org/2000/svg';
const openingStart = opening => `top top+=${getComputedStyle(opening).getPropertyValue('--header').trim()}`;

function svgElement(name, attributes) {
  const element = document.createElementNS(svgNS, name);
  for (const [attribute, value] of Object.entries(attributes)) element.setAttribute(attribute, value);
  return element;
}

function createMobileSheets() {
  const svg = svgElement('svg', {
    viewBox: '0 0 360 310', 'aria-hidden': 'true', focusable: 'false', class: 'mobile-neural',
  });
  const sheets = [];
  const rows = [0, 1, 2, 3, 4];
  const columns = [0, 1, 2, 3, 4];
  for (let plane = 0; plane < 3; plane += 1) {
    const group = svgElement('g', {});
    const x = 34 + plane * 103;
    const y = 98 - plane * 16;
    const location = (column, row) => [x + 14.5 * column, y + 26 * row - 6.6 * column];
    let lines = '';
    for (const row of rows) {
      for (const column of columns) {
        const at = location(column, row);
        if (row > 0) lines += `M${at}L${location(column, row - 1)}`;
        if (column > 0) lines += `M${at}L${location(column - 1, row)}`;
        if (row > 0 && column > 0 && (row + column) % 2 === 0) {
          lines += `M${at}L${location(column - 1, row - 1)}`;
        }
        if ((row + column + plane) % 3 === 0) {
          group.append(svgElement('circle', { cx: at[0], cy: at[1], r: row % 2 ? 1.8 : 2.5 }));
        }
      }
    }
    group.prepend(svgElement('path', { d: lines, class: 'mobile-neural-mesh' }));
    sheets.push(group);
    svg.append(group);
  }
  const signal = svgElement('path', {
    d: 'M16 173 C43 171 65 133 94 142 S135 164 175 140 S216 103 248 114 S287 135 342 84',
    class: 'mobile-neural-signal', pathLength: 1,
  });
  svg.append(signal);
  return { svg, sheets, signal };
}

function watchGeometry(refresh) {
  let available = true;
  document.fonts?.ready.then(() => { if (available) refresh(); });
  return () => { available = false; };
}

function restoreOpening(opening, scope) {
  scope.revert();
  delete opening.dataset.openingMode;
  opening.style.removeProperty('--opening-progress');
}

export function mountDesktopOpening(opening, render, preference) {
  const education = opening.querySelector('#education');
  const departure = opening.querySelector('[data-hero-departure]');
  const field = opening.querySelector('.visual-field');
  const entries = [...education.querySelectorAll('.education-entry')];
  let handoff;
  function alignEducation(trigger) {
    if (entries.length !== 2) return;
    const height = field.clientHeight;
    if (!height) return;
    // At the handoff the sticky art may already be moving with the wrapper's end.
    const stickyTop = Number.parseFloat(getComputedStyle(field.parentElement).top);
    const boundary = opening.getBoundingClientRect().bottom + scrollY - trigger.end - height;
    const fieldTop = Math.min(stickyTop, boundary);
    const [first, second] = entries.map(entry => {
      const dot = getComputedStyle(entry, '::before');
      const center = Number.parseFloat(dot.top) + Number.parseFloat(dot.height) / 2;
      return entry.getBoundingClientRect().top + scrollY - trigger.end + center;
    });
    handoff = { center: (fieldTop + height / 2 - (first + second) / 2) / height, span: (second - first) / height };
  }
  opening.dataset.openingMode = 'desktop';
  const state = { progress: 0 };
  function submit() {
    if (preference.paused) return;
    render(state.progress, handoff);
    opening.style.setProperty('--opening-progress', state.progress.toFixed(4));
  }

  const scope = gsap.context(() => {
    const timeline = gsap.timeline({
      onUpdate: submit,
      scrollTrigger: {
        trigger: opening,
        start: () => openingStart(opening),
        endTrigger: education,
        end: 'top 18%',
        scrub: 0.65,
        refreshPriority: 2,
        invalidateOnRefresh: true,
        onRefresh(trigger) {
          alignEducation(trigger);
          submit();
        },
      },
    });
    timeline.to(state, { progress: 1, duration: 1, ease: 'none' }, 0);
    if (departure) timeline.to(departure, { y: -42, duration: 0.46, ease: 'power1.inOut' }, 0.04);
    submit();
  }, opening);
  const stopRefresh = watchGeometry(() => ScrollTrigger.refresh());
  return {
    submit,
    dispose() {
      stopRefresh();
      restoreOpening(opening, scope);
    },
  };
}

export function mountMobileOpening(opening) {
  const field = opening.querySelector('.visual-field');
  const firstShape = field?.querySelector('img');
  if (!firstShape) return;
  const { svg, sheets, signal } = createMobileSheets();
  field.append(svg);
  opening.dataset.openingMode = 'mobile';
  const state = { progress: 0 };
  const scope = gsap.context(() => {
    const timeline = gsap.timeline({
      onUpdate: () => opening.style.setProperty('--opening-progress', state.progress.toFixed(4)),
      scrollTrigger: { trigger: opening, start: () => openingStart(opening), endTrigger: field, end: 'top 12%', scrub: 0.28 },
    });
    timeline
      .to(state, { progress: 1, duration: 1, ease: 'none' }, 0)
      .fromTo(svg, { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 0.76, ease: 'power1.inOut' }, 0)
      .to(firstShape, { opacity: 0.12, scale: 0.91, duration: 0.76, ease: 'power1.inOut' }, 0)
      .fromTo(sheets, { x: 28, scaleX: 0.68 }, { x: 0, scaleX: 1, stagger: 0.09, duration: 0.7, ease: 'power2.out' }, 0.04)
      .fromTo(signal, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.63, ease: 'none' }, 0.35);
  }, opening);
  const stopRefresh = watchGeometry(() => ScrollTrigger.refresh());
  return () => {
    stopRefresh();
    restoreOpening(opening, scope);
    svg.remove();
  };
}
