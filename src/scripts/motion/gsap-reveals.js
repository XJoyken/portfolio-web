import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { mountSignal } from './signal.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

function playEntrance() {
  const title = document.querySelector('[data-hero-title]');
  const intro = document.querySelector('[data-hero-intro]');
  const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'hero-line', tag: 'span' });
  gsap.timeline({ onComplete: () => split.revert() })
    .from(split.lines, { yPercent: 112, duration: .76, stagger: .08, ease: 'power4.out' })
    .fromTo(intro, {
      clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 16%)',
      y: 12,
    }, {
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      y: 0,
      duration: .62,
      ease: 'power3.out',
      clearProps: 'clipPath,transform',
    }, .23);
}

function revealProject(card, compact) {
  const feature = card.classList.contains('featured');
  const media = card.querySelector('.project-window');
  const image = media.querySelector('img');
  const wipe = compact ? 14 : feature ? 39 : 21;
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: card,
      start: 'top 96%',
      end: compact ? 'top 61%' : 'top 45%',
      scrub: compact ? true : .24,
    },
  })
    .fromTo(card, { '--project-wipe': wipe, '--project-reveal': 0 },
      { '--project-wipe': 0, '--project-reveal': 1, duration: 1, ease: 'power2.out' }, 0)
    .fromTo(image, { scale: compact ? 1.015 : 1.08, xPercent: feature && !compact ? 2 : 0 },
      { scale: 1, xPercent: 0, duration: 1 }, 0);
}

export function mountEditorialMotion({ entrance }) {
  const compact = matchMedia('(max-width: 51rem), (pointer: coarse)').matches;
  const stopSignal = mountSignal(gsap, ScrollTrigger, compact);
  const scope = gsap.context(() => {
    if (entrance && !compact && !location.hash && scrollY < 24 && performance.now() < 1150) playEntrance();
    for (const card of document.querySelectorAll('.project-card')) revealProject(card, compact);
  });
  return () => {
    stopSignal();
    scope.revert();
  };
}
