'use client';
import { useState } from 'react';
import { pillars } from '../lib/content';
import { useRest, go } from '../lib/touch';

const START = { id: 'stay', a: '/img/h-facade.webp', b: '/img/dancer.webp' };

function Pill({ p, set }) {
  const rest = useRest(() => set(p));
  return (
    <button className="pill" {...rest} onFocus={() => set(p)} onClick={() => go(p.id)}>{p.label}</button>
  );
}

export default function Stay() {
  const [cur, setCur] = useState(START);
  return (
    <section className="sec stay" id="stay">
      <div className="in">
        <div className="stay-text" data-rv>
          <h2>Four stars in the village of Peliatan</h2>
          <p>
            SenS Hotel &amp; Spa is a four-star hotel of 97 rooms in Peliatan, built on grounds that were once part of a royal
            family compound. The Ubud Royal Palace, the Monkey Forest, museums and art galleries are all within walking
            distance, and a free shuttle runs into central Ubud. Whether you come for business or a holiday, every stay is
            meant to be smart, sensible and easy.
          </p>
          <div className="pills" onPointerLeave={() => setCur(START)}>
            {pillars.map((p) => <Pill key={p.id} p={p} set={setCur} />)}
          </div>
        </div>
        <div className="mirror">
          {[cur.a, cur.b].map((s, k) => (
            <div className={`mirror-ph m${k}`} key={k}>
              <img key={s} src={s} alt={k ? 'A Balinese dancer in the hotel grounds' : 'The SenS Hotel facade'} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
