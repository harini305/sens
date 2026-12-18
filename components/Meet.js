'use client';
// Signature "Set the ballroom": a top-down plan of the 162 m² Peliatan Ballroom. Drag the partition down
// (or use the buttons / arrow keys) to split it into two mirrored rooms, switch theatre and banquet,
// and watch the seats walk to their places. Paused off-screen; seats jump under reduced motion.
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useRest } from '../lib/touch';

const N = 300;
function layout(mode, split) {
  const pts = [], tables = [];
  const theatre = (x0, x1, dir, rows, per) => {
    for (let c = 0; c < rows; c++) for (let r = 0; r < per; r++) {
      const t = c / (rows - 1), x = dir > 0 ? x0 + (x1 - x0) * t : x1 - (x1 - x0) * t;
      pts.push([x, .12 + .76 * (r / (per - 1))]);
    }
  };
  const banquet = (x0, x1, cols, rws) => {
    for (let c = 0; c < cols; c++) for (let r = 0; r < rws; r++) {
      const cx = x0 + (x1 - x0) * (cols === 1 ? .5 : c / (cols - 1)), cy = .2 + .6 * (rws === 1 ? .5 : r / (rws - 1));
      tables.push([cx, cy]);
      for (let s = 0; s < 10; s++) { const a = (s / 10) * Math.PI * 2; pts.push([cx + Math.cos(a) * .028, cy + Math.sin(a) * .056]); }
    }
  };
  if (mode === 't') {
    if (!split) theatre(.14, .95, 1, 15, 20);
    else { theatre(.13, .45, 1, 10, 15); theatre(.55, .87, -1, 10, 15); }
  } else if (!split) banquet(.14, .93, 7, 3);
  else { banquet(.13, .42, 5, 2); banquet(.58, .87, 5, 2); }
  const used = pts.length;
  while (pts.length < N) pts.push([.5, .5]);
  return { pts, tables, used };
}

const PHOTO = { t: '/img/m-theatre.webp', b: '/img/m-banquet.webp' };

export default function Meet({ ask }) {
  const cv = useRef(null), wrap = useRef(null), sec = useRef(null);
  const [split, setSplit] = useState(false), [mode, setMode] = useState('t'), [photo, setPhoto] = useState(PHOTO.t);
  const st = useRef({ wall: 0, from: layout('t', false), to: layout('t', false), p: 1, tableA: 1 });
  const draw = useRef(() => {});

  useEffect(() => {
    const c = cv.current, ctx = c.getContext('2d');
    let W = 0, H = 0;
    const size = () => {
      const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw.current();
    };
    draw.current = () => {
      const s = st.current, pad = 14, rw = W - pad * 2, rh = H - pad * 2;
      const X = (x) => pad + x * rw, Y = (y) => pad + y * rh;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(248,246,238,.06)'; ctx.fillRect(pad, pad, rw, rh);
      ctx.strokeStyle = 'rgba(248,246,238,.55)'; ctx.lineWidth = 2; ctx.strokeRect(pad, pad, rw, rh);
      // stages: one at the left; when divided, a second at the right end, mirroring the first
      ctx.fillStyle = '#B7BF5A';
      const stage = (x) => { ctx.beginPath(); ctx.roundRect(X(x), Y(.3), rw * .045, rh * .4, 6); ctx.fill(); };
      stage(.025);
      ctx.globalAlpha = s.wall; stage(1 - .025 - .045); ctx.globalAlpha = 1;
      // tables
      const tb = s.to.tables;
      ctx.fillStyle = 'rgba(248,246,238,.18)';
      ctx.globalAlpha = s.tableA;
      tb.forEach(([x, y]) => { ctx.beginPath(); ctx.ellipse(X(x), Y(y), rw * .018, rh * .036, 0, 0, Math.PI * 2); ctx.fill(); });
      ctx.globalAlpha = 1;
      // seats
      const p = s.p, a = s.from.pts, b = s.to.pts;
      ctx.fillStyle = '#F8F6EE';
      const r = Math.max(1.6, Math.min(W, H) * .0062);
      for (let k = 0; k < N; k++) {
        const ua = k < s.from.used, ub = k < s.to.used;
        if (!ua && !ub) continue;
        ctx.globalAlpha = ua && ub ? 1 : ub ? p : 1 - p;
        const x = a[k][0] + (b[k][0] - a[k][0]) * p, y = a[k][1] + (b[k][1] - a[k][1]) * p;
        ctx.beginPath(); ctx.arc(X(x), Y(y), r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      // partition wall, sliding down from the top
      if (s.wall > 0) {
        ctx.fillStyle = '#C9D06B';
        ctx.fillRect(X(.5) - 3, pad, 6, rh * s.wall);
      }
      ctx.fillStyle = '#C9D06B';
      ctx.beginPath(); ctx.arc(X(.5), pad + rh * s.wall, 9, 0, Math.PI * 2); ctx.fill();
    };
    const ro = new ResizeObserver(size); ro.observe(c);
    return () => ro.disconnect();
  }, []);

  const tl = useRef(null);
  const apply = (nm, ns) => {
    const s = st.current, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // freeze current positions as the new "from"
    const cur = { pts: s.from.pts.map((q, k) => [q[0] + (s.to.pts[k][0] - q[0]) * s.p, q[1] + (s.to.pts[k][1] - q[1]) * s.p]), used: Math.max(s.from.used, s.to.used) };
    if (s.p >= 1) { cur.used = s.to.used; }
    s.from = cur; s.to = layout(nm, ns); s.p = 0; s.tableA = 0;
    tl.current?.kill();
    if (reduce) { s.p = 1; s.tableA = 1; s.wall = ns ? 1 : 0; draw.current(); return; }
    tl.current = gsap.timeline({ onUpdate: () => draw.current() })
      .to(s, { wall: ns ? 1 : 0, duration: .6, ease: 'power2.inOut' }, 0)
      .to(s, { p: 1, duration: 1.1, ease: 'power3.inOut' }, .15)
      .to(s, { tableA: 1, duration: .5 }, .7);
  };
  const set = (nm, ns) => { setMode(nm); setSplit(ns); setPhoto(PHOTO[nm]); apply(nm, ns); };

  // drag the partition handle
  const drag = useRef(null);
  const down = (e) => {
    const r = cv.current.getBoundingClientRect();
    if (Math.abs(e.clientX - (r.left + r.width / 2)) > 40) return;
    drag.current = { y: e.clientY, h: r.height, w0: st.current.wall };
    cv.current.setPointerCapture(e.pointerId);
  };
  const moveP = (e) => {
    if (!drag.current) return;
    tl.current?.kill();
    st.current.wall = Math.min(1, Math.max(0, drag.current.w0 + (e.clientY - drag.current.y) / drag.current.h));
    draw.current();
  };
  const up = () => {
    if (!drag.current) return;
    drag.current = null;
    set(mode, st.current.wall > .5);
  };
  const key = (e) => {
    if (['ArrowDown', 'ArrowRight'].includes(e.key)) { e.preventDefault(); set(mode, true); }
    if (['ArrowUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); set(mode, false); }
  };
  const rest = useRest(() => setPhoto((p) => (p === '/img/m-pre.webp' ? PHOTO[mode] : p === PHOTO[mode] ? '/img/m-food.webp' : '/img/m-pre.webp')));

  const seats = mode === 't' ? (split ? 150 : 300) : (split ? 100 : 210);
  const read = split ? `Two rooms, ${seats} ${mode === 't' ? 'in theatre rows' : 'at banquet tables'} in each` : `One room, ${seats} ${mode === 't' ? 'in theatre rows' : 'at banquet tables'}`;

  return (
    <section className="sec meet" id="meet" ref={sec}>
      <div className="in">
        <div className="meet-text" data-rv>
          <h2>Set the ballroom</h2>
          <p>The Peliatan Ballroom is the largest in Ubud: 162 m² that opens as one hall or divides into two mirrored rooms, with a pre-function area and a boardroom for up to 16. Drag the wall, choose a setup and see it fill.</p>
          <div className="seg" role="group" aria-label="Rooms">
            <button className={!split ? 'on' : ''} aria-pressed={!split} onClick={() => set(mode, false)}>One room</button>
            <button className={split ? 'on' : ''} aria-pressed={split} onClick={() => set(mode, true)}>Two rooms</button>
          </div>
          <div className="seg" role="group" aria-label="Setup">
            <button className={mode === 't' ? 'on' : ''} aria-pressed={mode === 't'} onClick={() => set('t', split)}>Theatre</button>
            <button className={mode === 'b' ? 'on' : ''} aria-pressed={mode === 'b'} onClick={() => set('b', split)}>Banquet</button>
          </div>
          <p className="readout" aria-live="polite">{read}</p>
          <button className="btn" onClick={() => ask(`Event in the Peliatan Ballroom: ${read.toLowerCase()}`)}>Plan this event</button>
        </div>
        <div className="meet-vis">
          <div className="meet-photo" {...rest}><img key={photo} src={photo} alt="The Peliatan Ballroom set for an event" loading="lazy" /></div>
          <div className="plan" ref={wrap} role="slider" tabIndex={0} aria-label="Ballroom partition" aria-valuemin={0} aria-valuemax={1}
            aria-valuenow={split ? 1 : 0} aria-valuetext={split ? 'Two rooms' : 'One room'} onKeyDown={key}>
            <canvas ref={cv} onPointerDown={down} onPointerMove={moveP} onPointerUp={up} onPointerCancel={up} />
            <span className="plan-hint">Drag the wall down to divide</span>
          </div>
        </div>
      </div>
    </section>
  );
}
