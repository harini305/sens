'use client';
// Hero "The carved doors": the hotel's symmetrical carved entrance, as a transition. The next photo arrives
// as a pair of doors that swing shut over the old one from hinges at both edges, or the old photo opens
// outward like doors onto the new one. Vertical or horizontal doors, closing or opening: a different
// change every time, always mirrored about the centre. A tap starts the next change.
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { heroSlides } from '../lib/content';

const VAR = [
  { axis: 'v', way: 'close' }, { axis: 'h', way: 'open' }, { axis: 'v', way: 'open' }, { axis: 'h', way: 'close' },
];
const NAMES = ['Facade', 'Pool', 'Lobby', 'Ballroom'];
// Same choice the browser makes from the first slide's srcset: the 1280px file unless the screen needs more.
const big = () => typeof window !== 'undefined' && Math.max(innerWidth, innerHeight * 1.47) * Math.min(devicePixelRatio || 1, 2) > 1300;
const src = (s) => `${s.src}${big() ? '' : '-s'}.webp`;

export default function Hero() {
  const root = useRef(null), base = useRef(null), doors = useRef(null), zoom = useRef(null);
  const [i, setI] = useState(0);
  const busy = useRef(false), idx = useRef(0), n = useRef(0);

  const turn = async (to) => {
    if (busy.current || to === idx.current) return;
    busy.current = true;
    const s = heroSlides[to], cur = heroSlides[idx.current];
    const pre = new Image(); pre.src = src(s);
    try { await pre.decode(); } catch { /* shown once loaded */ }
    const v = VAR[n.current++ % VAR.length];
    const D = doors.current, [a, b] = D.children;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setImg = (sl) => [a, b].forEach((d) => { const im = d.querySelector('img'); im.src = src(sl); im.style.objectPosition = sl.pos; });
    const swapBase = () => { base.current.srcset = ''; base.current.src = src(s); base.current.style.objectPosition = s.pos; };
    const finish = () => { gsap.set(D, { autoAlpha: 0 }); idx.current = to; setI(to); busy.current = false; };
    D.dataset.axis = v.axis;
    const rot = v.axis === 'v' ? 'rotationY' : 'rotationX';
    const other = v.axis === 'v' ? 'rotationX' : 'rotationY';
    const sign = v.axis === 'v' ? 1 : -1;
    const shade = [a, b].map((d) => d.querySelector('b'));
    gsap.set([a, b], { [other]: 0 });

    if (reduce) {
      setImg(s); gsap.set([a, b], { [rot]: 0 }); gsap.set(shade, { opacity: 0 });
      gsap.fromTo(D, { autoAlpha: 0 }, { autoAlpha: 1, duration: .6, onComplete: () => { swapBase(); requestAnimationFrame(finish); } });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });
    if (v.way === 'close') {
      setImg(s);
      tl.set(a, { [rot]: 96 * sign }).set(b, { [rot]: -96 * sign }).set(shade, { opacity: .75 }).set(D, { autoAlpha: 1 })
        .to([a, b], { [rot]: 0, duration: 1.7 })
        .to(shade, { opacity: 0, duration: 1.2 }, '<.5')
        .add(() => { swapBase(); requestAnimationFrame(finish); });
    } else {
      setImg(cur);
      tl.set([a, b], { [rot]: 0 }).set(shade, { opacity: 0 }).set(D, { autoAlpha: 1 })
        .add(swapBase)
        .to(a, { [rot]: 100 * sign, duration: 1.8 }, '+=.05')
        .to(b, { [rot]: -100 * sign, duration: 1.8 }, '<')
        .to(shade, { opacity: .8, duration: 1.4 }, '<')
        .add(finish);
    }
  };

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const z = gsap.to(zoom.current, { scale: 1.035, duration: 10, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    let vis = true;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }, { threshold: .4 });
    io.observe(root.current);
    const id = reduce ? null : setInterval(() => { if (vis && !document.hidden) turn((idx.current + 1) % heroSlides.length); }, 6500);
    // the other slides load once the page itself has finished loading
    const warm = () => heroSlides.slice(1).forEach((s) => { const im = new Image(); im.src = src(s); });
    if (document.readyState === 'complete') warm(); else addEventListener('load', warm, { once: true });
    return () => { z.kill(); io.disconnect(); clearInterval(id); removeEventListener('load', warm); };
  }, []);

  const tap = (e) => { if (!e.target.closest('a,button')) turn((idx.current + 1) % heroSlides.length); };

  return (
    <section className="hero" id="top" ref={root} onClick={tap} aria-label="SenS Hotel & Spa">
      <div className="hero-zoom" ref={zoom}>
        <img ref={base} className="hero-img" src={`${heroSlides[0].src}.webp`} srcSet={`${heroSlides[0].src}-s.webp 1280w, ${heroSlides[0].src}.webp 1920w`}
          sizes="max(100vw, 147svh)" alt={heroSlides[i].alt} fetchPriority="high" style={{ objectPosition: heroSlides[0].pos }} />
        <div className="doors" ref={doors} data-axis="v" aria-hidden="true">
          <div className="door d1"><img alt="" /><b /></div>
          <div className="door d2"><img alt="" /><b /></div>
        </div>
      </div>
      <div className="hero-shade" />
      <div className="hero-copy">
        <h1>Stay smart, stay SenSible, stay SenS</h1>
        <p>A welcome haven in downtown Ubud: a four-star hotel, spa and the largest ballroom in town, in the village of Peliatan.</p>
        <div className="btns">
          <a className="btn" href="#celebrate">Book your stay</a>
          <a className="btn ghost" href="#rest">See the rooms</a>
        </div>
      </div>
      <div className="hero-views" role="group" aria-label="Choose a view">
        {heroSlides.map((s, k) => (
          <button key={s.src} className={k === i ? 'on' : ''} aria-pressed={k === i} aria-label={`Show the ${NAMES[k].toLowerCase()}`}
            onClick={(e) => { e.stopPropagation(); turn(k); }}>{NAMES[k]}</button>
        ))}
      </div>
    </section>
  );
}
