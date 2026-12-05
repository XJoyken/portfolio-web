import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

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

function drawEducation() {
  const list = document.querySelector('.education-list');
  const entries = list.querySelectorAll('.education-entry');
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: list, start: 'top 91%', end: 'top 43%', scrub: .38 },
  })
    .fromTo(list, { '--education-line': 1 }, { '--education-line': 0, duration: .85 }, .12)
    .fromTo(entries[0], { '--education-dot': 0, '--education-nudge': '-10px' },
      { '--education-dot': 1, '--education-nudge': '0px', duration: .36, ease: 'power2.out' }, 0)
    .fromTo(entries[1], { '--education-dot': 0, '--education-nudge': '-13px' },
      { '--education-dot': 1, '--education-nudge': '0px', duration: .45, ease: 'power2.out' }, .52);
}

function openSubjects() {
  const subjectList = document.querySelector('.subjects');
  const items = [...subjectList.children].slice(0, 4);
  gsap.timeline({
    scrollTrigger: { trigger: subjectList, start: 'top 94%', end: 'top 58%', scrub: .32 },
  })
    .fromTo(subjectList, { '--subjects-rule': 0 }, { '--subjects-rule': 1, duration: .7, ease: 'power2.out' }, 0)
    .fromTo(items, { '--subject-shutter': 24, y: 22 }, {
      '--subject-shutter': 0, y: 0, ease: 'power2.out', duration: .74, stagger: .07,
    }, .08);
}

function revealProject(card, compact) {
  const feature = card.classList.contains('featured');
  const media = card.querySelector('.project-window');
  const image = media.querySelector('img');
  const wipe = compact ? 21 : feature ? 63 : 26;
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: card,
      start: 'top 96%',
      end: compact ? 'top 60%' : feature ? 'top 19%' : 'top 39%',
      scrub: compact ? .18 : .55,
    },
  })
    .fromTo(card, { '--project-wipe': wipe },
      { '--project-wipe': 0, duration: 1, ease: feature && !compact ? 'power1.inOut' : 'power2.out' }, 0)
    .fromTo(card, { '--project-shutter': compact ? 15 : 55 },
      { '--project-shutter': 0, duration: .76, ease: 'power2.out' }, .12)
    .fromTo(image, { scale: compact ? 1.035 : 1.14, xPercent: feature && !compact ? 4 : 0 },
      { scale: 1, xPercent: 0, duration: 1 }, 0);
}

export function mountEditorialMotion({ entrance }) {
  const compact = matchMedia('(max-width: 51rem), (pointer: coarse)').matches;
  const scope = gsap.context(() => {
    if (entrance && !compact && !location.hash && scrollY < 24 && performance.now() < 1150) playEntrance();
    drawEducation();
    openSubjects();
    for (const card of document.querySelectorAll('.project-card')) revealProject(card, compact);
  });
  return () => scope.revert();
}
