'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { venues, plates, menus } from '../lib/content';
import { useRest } from '../lib/touch';
import Flip from './Flip';

export default function Dine() {
  const [v, setV] = useState(0), [ph, setPh] = useState(0);
  const dlg = useRef(null), body = useRef(null);
  const ven = venues[v];
  const pick = (k) => {
    if (k === v) return;
    setV(k); setPh(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      gsap.fromTo(body.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out' });
  };
  const rest = useRest(() => setPh((p) => (p + 1) % 3));
  const order = [ph, (ph + 1) % 3, (ph + 2) % 3];
  const plateImg = ['/img/chef.webp', '/img/menu-cover.webp'];

  return (
    <section className="sec dine" id="dine">
      <div className="in">
        <div className="dine-text" data-rv>
          <h2>Dine at Yonne</h2>
          <div className="tabs" role="tablist" aria-label="Where to eat">
            {venues.map((x, k) => (
              <button key={x.id} role="tab" aria-selected={k === v} className={k === v ? 'on' : ''} onClick={() => pick(k)}>{x.name}</button>
            ))}
          </div>
          <div ref={body} role="tabpanel">
            <p>{ven.text}</p>
            <dl className="hours">{ven.hours.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          </div>
          <button className="btn light" onClick={() => dlg.current.showModal()}>See the menus</button>
        </div>
        <div className="trio" {...rest}>
          {order.map((o, k) => (
            <div className={`trio-ph t${k}`} key={k}><img key={ven.imgs[o]} src={ven.imgs[o]} alt={`${ven.name}, photo ${o + 1}`} loading="lazy" /></div>
          ))}
        </div>
        <div className="plates">
          {plates.map((p, k) => (
            <Flip key={p.name} className="plate" label={p.name}
              front={<><img src={plateImg[k]} alt="" loading="lazy" /><div className="plate-cap"><h3>{p.name}</h3><p>{p.price}</p></div></>}
              back={<><h3>{p.name}</h3><p className="small">{p.note}</p><ul>{p.back.map((b) => <li key={b}>{b}</li>)}</ul></>} />
          ))}
        </div>
      </div>
      <dialog ref={dlg} className="menus" aria-label="Menus" onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}>
        <h3>Menus</h3>
        <ul>{menus.map(([l, h]) => <li key={h}><a href={h} target="_blank" rel="noopener">{l}</a></li>)}</ul>
        <button className="btn" onClick={() => dlg.current.close()}>Close</button>
      </dialog>
    </section>
  );
}
