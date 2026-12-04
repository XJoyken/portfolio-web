const easing = 'cubic-bezier(.22, 1, .36, 1)';

export function mountReveals({ entrance }) {
  if (typeof Element === 'undefined' || typeof Element.prototype.animate !== 'function') return () => {};

  const animations = new Set();
  const animate = (element, keyframes, duration, delay = 0) => {
    if (!element) return;
    const animation = element.animate(keyframes, { duration, delay, easing, fill: 'backwards' });
    animations.add(animation);
    const forget = () => animations.delete(animation);
    animation.finished.then(forget, forget);
  };

  if (entrance && !location.hash && scrollY < 32 && performance.now() < 1200) {
    animate(document.querySelector('[data-hero-title]'), [
      { clipPath: 'inset(0 0 14% 0)', transform: 'translateY(8px)', opacity: 0.78 },
      { clipPath: 'inset(0)', transform: 'translateY(0)', opacity: 1 },
    ], 800);
    animate(document.querySelector('[data-hero-intro]'), [
      { opacity: 0.76, transform: 'translateY(12px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], 800, 100);
  }

  const timeline = document.querySelector('.education-list');
  const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      observer.unobserve(element);
      if (element === timeline) {
        element.dataset.timelineReveal = '';
      } else {
        const distance = element.classList.contains('education-entry') ? 16 : 12;
        animate(element, [
          { opacity: 0.78, transform: `translateY(${distance}px)` },
          { opacity: 1, transform: 'translateY(0)' },
        ], 580);
      }
    }
  }, { threshold: 0.12 }) : null;

  if (observer) {
    const elements = [...document.querySelectorAll('[data-reveal]')];
    if (timeline) elements.push(timeline);
    for (const element of elements) {
      if (element.getBoundingClientRect().top >= innerHeight) observer.observe(element);
    }
  }

  return () => {
    observer?.disconnect();
    if (timeline) delete timeline.dataset.timelineReveal;
    for (const animation of animations) animation.cancel();
    animations.clear();
  };
}
