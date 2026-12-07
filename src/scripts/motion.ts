import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Page motion, kept deliberately small:
 * - the hero enters once on load;
 * - two scroll moments, each inside its own section: the pinned 38 → 6 hours scene,
 *   and the statement that lights up word by word.
 * Hover and press micro-motion lives in CSS. Without JS or with reduced motion every
 * element shows in its final state.
 */
export function initMotion() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const root = document.documentElement;
    root.classList.add('motion');

    // Hero entrance: headline words rise in, then the copy and buttons.
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('[data-hero-word]', { y: 0, yPercent: 105 }, { y: 0, yPercent: 0, duration: 0.9, stagger: 0.07 }, 0.1);
    root.classList.add('ready');
    tl.fromTo('[data-hero-item]', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 }, 0.45);

    // Moment 1: pin the proof scene and scrub the hours from 38 down to about 6.
    const proof = document.querySelector<HTMLElement>('[data-proof]');
    const bar = document.querySelector('[data-hours-bar]');
    const num = document.querySelector<HTMLElement>('[data-proof-num]');
    if (proof && bar && num) {
      const n = { v: 38 };
      num.textContent = '38';
      const ptl = gsap.timeline({
        scrollTrigger: { trigger: proof, start: 'top top', end: '+=90%', pin: true, scrub: 0.6, anticipatePin: 1 },
      });
      ptl.fromTo(bar, { scaleX: 1 }, { scaleX: 0.158, duration: 1, ease: 'none' }, 0.1);
      ptl.to(n, { v: 6, duration: 1, ease: 'none', onUpdate: () => { num.textContent = String(Math.round(n.v)); } }, 0.1);
      ptl.to({}, { duration: 0.15 });
    }

    // Moment 2: the statement lights up word by word as it crosses the screen.
    const words = gsap.utils.toArray<HTMLElement>('[data-statement] .sw');
    if (words.length) {
      gsap.fromTo(words, { color: '#7d868f' }, {
        color: '#102a3a', stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '[data-statement]', start: 'top 80%', end: 'bottom 45%', scrub: true },
      });
    }

    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

    return () => {
      root.classList.remove('motion', 'ready');
      gsap.set('[data-statement] .sw', { clearProps: 'color' });
    };
  });
}
