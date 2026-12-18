'use client';
import { useEffect, useState } from 'react';
import gsap from 'gsap';
import Hero from './Hero';
import Stay from './Stay';
import Rest from './Rest';
import Dine from './Dine';
import Relax from './Relax';
import Meet from './Meet';
import Celebrate from './Celebrate';
import { Header, Footer } from './Chrome';
import { go } from '../lib/touch';
import { flow } from './Flow';

export default function Site() {
  const [topic, setTopic] = useState('');
  const ask = (t) => { setTopic(t); go('celebrate'); };

  useEffect(() => flow(), []);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...document.querySelectorAll('[data-rv]')];
    gsap.set(els, { opacity: 0, y: 24 });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      gsap.to(e.target, { opacity: 1, y: 0, duration: .8, ease: 'power3.out', clearProps: 'transform' });
    }), { threshold: .12 });
    els.forEach((el) => io.observe(el));
    const fail = setTimeout(() => {
      els.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) gsap.to(el, { opacity: 1, y: 0, duration: .3 }); });
    }, 2000);
    return () => { io.disconnect(); clearTimeout(fail); };
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stay />
        <Rest ask={ask} />
        <Dine />
        <Relax />
        <Meet ask={ask} />
        <Celebrate topic={topic} setTopic={setTopic} />
      </main>
      <Footer />
    </>
  );
}
