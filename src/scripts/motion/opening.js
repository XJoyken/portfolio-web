import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const svgNS = 'http://www.w3.org/2000/svg';
export const phase = (value, start, end) => {
  const fraction = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return fraction * fraction * (3 - 2 * fraction);
};

function svgElement(name, attributes) {
  const element = document.createElementNS(svgNS, name);
  for (const [attribute, value] of Object.entries(attributes)) element.setAttribute(attribute, value);
  return element;
}

function createMobileSheets() {
  const svg = svgElement('svg', {
    viewBox: '0 0 360 270', 'aria-hidden': 'true', focusable: 'false', class: 'mobile-neural',
  });
  const sheets = [0, 1, 2].map((plane) => {
    const group = svgElement('g', {});
    const location = (column, row) => [67 + plane * 82 + 12 * column, 72 - plane * 8 + 24 * row - 5 * column];
    let lines = '';
    for (let row = 0; row < 5; row += 1) {
      for (let column = 0; column < 5; column += 1) {
        const at = location(column, row);
        if (row > 0) lines += `M${at}L${location(column, row - 1)}`;
        if (column > 0) lines += `M${at}L${location(column - 1, row)}`;
        if ((row + column + plane) % 3 === 0) {
          group.append(svgElement('circle', { cx: at[0], cy: at[1], r: row % 2 ? 1.5 : 2.15 }));
        }
      }
    }
    group.prepend(svgElement('path', { d: lines, fill: 'none', stroke: '#7598f2', 'stroke-width': '.75' }));
    svg.append(group);
    return group;
  });
  const core = svgElement('circle', { r: 2.6, fill: '#c2d2ff', opacity: 0 });
  svg.append(core);
  return { svg, sheets, core };
}

export function mountOpening(opening, connection, { render, preference } = {}) {
  const desktop = Boolean(render);
  const field = opening.querySelector('.visual-field');
  const art = field.querySelector('img');
  const departure = opening.querySelector('[data-hero-departure]');
  const second = opening.querySelector('.education-entry:last-child [data-signal-point]');
  const mobile = desktop ? null : createMobileSheets();
  if (mobile) field.append(mobile.svg);
  opening.dataset.openingMode = desktop ? 'desktop' : 'mobile';

  const output = { x: desktop ? .38 : .5, y: desktop ? .62 : .63, blend: 0 };
  connection.output = output;
  connection.progress = 0;
  const state = { progress: 0 };
  let active = true;

  function submit() {
    const progress = state.progress;
    connection.progress = progress;
    output.blend = phase(progress, .55, .61);
    if (desktop) {
      opening.toggleAttribute('data-neural-extracted', progress >= .61);
      render(progress, output);
    } else {
      const activate = phase(progress, .12, .29);
      const residual = activate * (1 - phase(progress, .39, .55));
      const coreX = output.x * 360;
      const coreY = output.y * 270;
      art.style.opacity = 1 - phase(progress, .12, .36);
      art.style.transform = `scale(${1 + activate * .058})`;
      mobile.sheets.forEach((sheet, index) => {
        const scale = 1 - phase(progress, .32 + index * .023, .58);
        const offset = (index - 1) * 18 * activate * scale;
        sheet.setAttribute('opacity', residual);
        sheet.setAttribute('transform', `translate(${coreX * (1 - scale) + offset} ${coreY * (1 - scale)}) scale(${scale})`);
      });
      mobile.core.setAttribute('cx', coreX);
      mobile.core.setAttribute('cy', coreY);
      mobile.core.setAttribute('opacity', phase(progress, .39, .55) * (1 - output.blend));
    }
    opening.style.setProperty('--opening-progress', progress.toFixed(4));
    connection.paint?.();
  }

  function syncPause() {
    const paused = preference?.paused ?? false;
    if (connection.paused === paused) return;
    connection.paused = paused;
    opening.toggleAttribute('data-opening-paused', paused);
    ScrollTrigger.refresh();
    if (!paused) submit();
  }

  const scope = gsap.context(() => {
    const timeline = gsap.timeline({
      onUpdate: submit,
      scrollTrigger: {
        id: 'neural-opening',
        trigger: desktop ? opening : field,
        start: desktop ? 'top top' : 'clamp(top 70%)',
        endTrigger: second,
        end: 'top 65%',
        scrub: desktop ? .24 : .3,
        refreshPriority: 2,
        onRefresh(trigger) {
          connection.end = trigger.end;
          submit();
        },
        onUpdate(trigger) {
          // Direct links and fast jumps can land well outside the opening.
          const distance = Math.max(trigger.start - trigger.scroll(), trigger.scroll() - trigger.end);
          if (distance > innerHeight * .35) trigger.getTween()?.progress(1);
        },
      },
    });
    timeline.to(state, { progress: 1, duration: 1, ease: 'none' }, 0);
    if (desktop) timeline.to(departure, { y: -30, duration: .44, ease: 'sine.inOut' }, .15);
  }, opening);
  if (preference?.paused) syncPause();
  else ScrollTrigger.refresh();
  document.fonts?.ready.then(() => { if (active) ScrollTrigger.refresh(); });

  return {
    syncPause,
    dispose() {
      active = false;
      scope.revert();
      delete opening.dataset.openingMode;
      opening.removeAttribute('data-opening-paused');
      opening.removeAttribute('data-neural-extracted');
      opening.style.removeProperty('--opening-progress');
      delete connection.output;
      delete connection.end;
      connection.paused = false;
      if (mobile) {
        mobile.svg.remove();
        art.style.removeProperty('opacity');
        art.style.removeProperty('transform');
      }
      ScrollTrigger.refresh();
    },
  };
}
