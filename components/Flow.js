'use client';
// Scroll flow "Two halves meet" (GSAP ScrollTrigger, scrub, no Lenis). The scroll is the clock: every
// section arrives in a mirrored way, from the centre line of the symmetrical facade, and closes again on
// the way back. Every entrance finishes exactly when the section top reaches the header, so nav links
// still land on a finished layout. Forms stay calm. Off under reduced motion.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function flow() {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const hdr = () => document.querySelector('.hdr').offsetHeight;
    const enter = (sel, vars, trig) => {
      const el = typeof sel === 'string' ? document.querySelectorAll(sel) : sel;
      if (!el || !el.length) return;
      return gsap.fromTo(el, vars.from, { ...vars.to, ease: 'none', scrollTrigger: {
        trigger: trig || el[0], start: 'top bottom', end: () => `top ${hdr()}`, scrub: .6, invalidateOnRefresh: true } });
    };
    const sec = (id) => document.getElementById(id);

    // Hero: the photo sinks slower than the page, the words lift away
    gsap.to('.hero-zoom', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-copy, .hero-views', { y: -90, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '10% top', end: '70% top', scrub: true } });

    // Stay: the two halves of the oval slide in from either side and meet on the centre line
    enter('.mirror-ph.m0', { from: { xPercent: -28, rotate: -4 }, to: { xPercent: 0, rotate: 0 } }, sec('stay'));
    enter('.mirror-ph.m1', { from: { xPercent: 28, rotate: 4 }, to: { xPercent: 0, rotate: 0 } }, sec('stay'));

    // Rest: mirrored depths, the outer cards rise from deeper than the middle one
    enter([document.querySelectorAll('.room')[0], document.querySelectorAll('.room')[2]].filter(Boolean),
      { from: { y: 220 }, to: { y: 0 } }, sec('rest'));
    enter('.room:nth-child(2)', { from: { y: 90 }, to: { y: 0 } }, sec('rest'));

    // Dine: the photo trio opens out of the logo's oval badge; the plates slide in from the right
    enter('.trio', { from: { clipPath: 'ellipse(28% 22% at 50% 50%)' }, to: { clipPath: 'ellipse(75% 75% at 50% 50%)' } }, sec('dine'));
    enter('.plates', { from: { xPercent: 35 }, to: { xPercent: 0 } }, sec('dine'));

    // Relax: the arch opens from a centre seam, the photo settles from a slight zoom
    enter('.relax-big', { from: { clipPath: 'inset(0% 34% 0% 34%)' }, to: { clipPath: 'inset(0% 0% 0% 0%)' } }, sec('relax'));
    enter('.relax-big img', { from: { scale: 1.25 }, to: { scale: 1 } }, sec('relax'));

    // Meet: the ballroom opens from a horizontal seam like its partition, the plan slides up
    enter('.meet-vis', { from: { clipPath: 'inset(30% 0% 30% 0% round 22px)' }, to: { clipPath: 'inset(0% 0% 0% 0% round 22px)' } }, sec('meet'));
    enter('.plan', { from: { yPercent: 40 }, to: { yPercent: 0 } }, sec('meet'));

    // Celebrate: packages come in mirrored from both sides; the form stays still
    enter('.pack:nth-child(odd)', { from: { xPercent: -18 }, to: { xPercent: 0 } }, sec('celebrate'));
    enter('.pack:nth-child(even)', { from: { xPercent: 18 }, to: { xPercent: 0 } }, sec('celebrate'));

    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => clearTimeout(t);
  });
  return () => mm.revert();
}
