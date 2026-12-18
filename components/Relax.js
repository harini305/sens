'use client';
// Advanced effect "Silk Page": on a tab change the photo ripples like silk (SVG turbulence displacement)
// and settles flat as the new photo arrives.
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { relax } from '../lib/content';

export default function Relax() {
  const [k, setK] = useState(0);
  const disp = useRef(null), turb = useRef(null), img = useRef(null), busy = useRef(false);
  const r = relax[k];

  const pick = async (n) => {
    if (n === k || busy.current) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setK(n); return; }
    busy.current = true;
    const pre = new Image(); pre.src = relax[n].img;
    try { await pre.decode(); } catch { /* fine */ }
    const s = { d: 0, f: .004 };
    const draw = () => { disp.current.setAttribute('scale', s.d); turb.current.setAttribute('baseFrequency', `${s.f} ${s.f * 2.2}`); };
    img.current.style.filter = 'url(#silk)';
    gsap.timeline({ onUpdate: draw, onComplete: () => { img.current.style.filter = ''; busy.current = false; } })
      .to(s, { d: 70, f: .012, duration: .45, ease: 'power2.in' })
      .to(img.current, { opacity: 0, duration: .2 }, '-=.15')
      .add(() => setK(n))
      .to(img.current, { opacity: 1, duration: .3 })
      .to(s, { d: 0, f: .004, duration: .9, ease: 'power3.out' }, '<');
  };

  return (
    <section className="sec relax" id="relax">
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id="silk" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.004 0.009" numOctaves="2" seed="4" />
          <feDisplacementMap ref={disp} in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="in">
        <div className="relax-big"><img ref={img} src={r.img} alt={r.name} loading="lazy" /></div>
        <div className="relax-text" data-rv>
          <h2>Slow down at SenS Spa</h2>
          <div className="tabs" role="tablist" aria-label="Spa, pool and gym">
            {relax.map((x, n) => (
              <button key={x.id} role="tab" aria-selected={n === k} className={n === k ? 'on' : ''} onClick={() => pick(n)}>{x.name}</button>
            ))}
          </div>
          <p role="tabpanel">{r.text}</p>
          <dl className="hours">{r.facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          <div className="relax-small">
            {r.small.map((s) => <div key={s} className="rs"><img src={s} alt="" loading="lazy" /></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
