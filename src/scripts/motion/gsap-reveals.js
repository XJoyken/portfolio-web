import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function mountEditorialMotion({ entrance, revealed }) {
  const timeline = document.querySelector('.education-list');
  const scope = gsap.context(() => {
    if (entrance && !location.hash && scrollY < 32 && performance.now() < 1200) {
      const title = document.querySelector('[data-hero-title]');
      const intro = document.querySelector('[data-hero-intro]');
      const hero = gsap.timeline({ defaults: { duration: 0.8, ease: 'power3.out', clearProps: 'clipPath,transform,opacity' } });
      if (title) hero.fromTo(title, { clipPath: 'inset(0 0 14% 0)', y: 8, opacity: 0.78 },
        { clipPath: 'inset(0)', y: 0, opacity: 1 }, 0);
      if (intro) hero.fromTo(intro, { y: 12, opacity: 0.76 }, { y: 0, opacity: 1 }, 0.1);
    }

    for (const target of document.querySelectorAll('[data-reveal]')) {
      if (revealed.has(target) || target.getBoundingClientRect().top < innerHeight) continue;
      const y = target.classList.contains('education-entry') ? 16 : 12;
      gsap.fromTo(target, { opacity: 0.78, y }, {
        opacity: 1, y: 0, duration: 0.58, ease: 'power3.out', immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: target, start: 'top 88%', once: true,
          onEnter: () => revealed.add(target),
        },
      });
    }

    if (timeline && !revealed.has(timeline) && timeline.getBoundingClientRect().top >= innerHeight) {
      ScrollTrigger.create({
        trigger: timeline, start: 'top 88%', once: true,
        onEnter: () => {
          revealed.add(timeline);
          timeline.dataset.timelineReveal = '';
        },
      });
    }
  });

  return () => {
    scope.revert();
    if (timeline) delete timeline.dataset.timelineReveal;
  };
}
