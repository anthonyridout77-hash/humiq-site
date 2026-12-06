import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, CustomEase);

/**
 * Page motion. Everything is fully visible without JS and with reduced motion:
 * the hero bar's CSS end state is scaleX(0.158), and hidden start states only
 * apply once the inline head script has put the `motion` class on <html>.
 */
export function initMotion() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    document.documentElement.classList.add('motion');
    const ease = CustomEase.create('humiq', '0.65,0,0.25,1');

    // Hero: headline words rise in, then copy, then the hours bar shrinks
    // from 38 to about 6 while the figure counts down with it.
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('[data-hero-word]', { yPercent: 105 }, { yPercent: 0, duration: 0.9, stagger: 0.07 }, 0.1);
    tl.fromTo('[data-hero-item]', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 }, 0.45);

    const bar = document.querySelector('[data-hours-bar]');
    const label = document.querySelector('[data-hours-label]');
    const count = document.querySelector<HTMLElement>('[data-hours-count]');
    if (label) tl.fromTo(label, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.9);
    if (bar) tl.fromTo(bar, { scaleX: 1 }, { scaleX: 0.158, duration: 1.6, ease }, 1.2);
    if (count) {
      const n = { v: 38 };
      count.textContent = '38';
      tl.to(n, { v: 6, duration: 1.6, ease, onUpdate: () => { count.textContent = String(Math.round(n.v)); } }, 1.2);
    }

    // Resonance rings: a slow hum, and a gentle drift as the band scrolls away.
    gsap.utils.toArray<SVGElement>('.rings, .contact-rings').forEach((svg) => {
      gsap.utils.toArray<SVGCircleElement>(svg.querySelectorAll('.ring')).forEach((ring, i) => {
        gsap.fromTo(ring, { scale: 0.96 }, {
          scale: 1.04, transformOrigin: '50% 50%', duration: 3.2, ease: 'sine.inOut',
          repeat: -1, yoyo: true, delay: i * 0.35,
        });
      });
      gsap.to(svg, {
        yPercent: 12, rotate: 8, ease: 'none',
        scrollTrigger: { trigger: svg.parentElement, start: 'top top', end: 'bottom top', scrub: true },
      });
    });

    // Section reveals on scroll.
    const reveals = gsap.utils.toArray<HTMLElement>('.reveal');
    gsap.set(reveals, { opacity: 0, y: 28 });
    ScrollTrigger.batch(reveals, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09, overwrite: true }),
    });

    // Step lines draw across, one after another.
    const steps = gsap.utils.toArray<HTMLElement>('.step');
    if (steps.length) {
      gsap.set(steps, { '--line': 0 });
      gsap.to(steps, {
        '--line': 1, duration: 0.9, ease: 'power2.inOut', stagger: 0.25,
        scrollTrigger: { trigger: steps[0], start: 'top 85%', once: true },
      });
    }

    // Photos drift slightly inside their frames as you scroll.
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((frame) => {
      const img = frame.querySelector('img');
      if (!img) return;
      gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, {
        yPercent: 6, scale: 1.14, ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    // Lazy images change layout height as they load.
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

    return () => {
      document.documentElement.classList.remove('motion');
      gsap.set(reveals, { clearProps: 'opacity,transform' });
      gsap.set('.step', { clearProps: '--line' });
    };
  });
}
