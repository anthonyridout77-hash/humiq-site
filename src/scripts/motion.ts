import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, CustomEase);

/**
 * Page motion. Content is fully visible without JS and with reduced motion:
 * the hero bar's CSS end state is scaleX(0.158), and .reveal elements are only
 * hidden once the `motion` class is on <html>.
 */
export function initMotion() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    document.documentElement.classList.add('motion');

    // Hero: "38 hrs → about 6 hrs a week". Same timing as the canvas:
    // bar shrinks 1.6s after a 0.7s pause, then the label fades in.
    const ease = CustomEase.create('humiq', '0.65,0,0.25,1');
    const bar = document.querySelector('[data-hours-bar]');
    const label = document.querySelector('[data-hours-label]');
    const tl = gsap.timeline();
    tl.fromTo('[data-hero-item]', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', stagger: 0.08 }, 0);
    if (bar) tl.fromTo(bar, { scaleX: 1 }, { scaleX: 0.158, duration: 1.6, ease }, 0.7);
    if (label) tl.fromTo(label, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.out' }, 2.1);

    // Section reveals on scroll.
    const reveals = gsap.utils.toArray<HTMLElement>('.reveal');
    gsap.set(reveals, { opacity: 0, y: 24 });
    ScrollTrigger.batch(reveals, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.08, overwrite: true }),
    });

    return () => {
      document.documentElement.classList.remove('motion');
      gsap.set(reveals, { clearProps: 'opacity,transform' });
    };
  });
}
