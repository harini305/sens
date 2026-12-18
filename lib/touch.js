'use client';
// Photos change when the cursor comes to rest on an element: mouse only, real movement, 140 ms of stillness.
import { useRef } from 'react';

export function useRest(onRest, delay = 140) {
  const t = useRef(0), last = useRef(null);
  const move = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const p = last.current;
    if (p && Math.abs(p.x - e.clientX) + Math.abs(p.y - e.clientY) < 2) return;
    last.current = { x: e.clientX, y: e.clientY };
    clearTimeout(t.current);
    t.current = setTimeout(() => onRest(e), delay);
  };
  const leave = () => { clearTimeout(t.current); last.current = null; };
  return { onPointerMove: move, onPointerLeave: leave };
}

export const go = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
};
