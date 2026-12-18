'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { contact } from '../lib/content';

const NAV = [['stay', 'Stay'], ['rest', 'Rest'], ['dine', 'Dine'], ['relax', 'Relax'], ['meet', 'Meet'], ['celebrate', 'Celebrate']];

export function Header({ home = true }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = document.documentElement;
    const on = () => { h.dataset.solid = String(!home || scrollY > innerHeight * .6); };
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, [home]);
  const href = (id) => (home ? `#${id}` : `/#${id}`);
  return (
    <header className="hdr">
      <a className="logo" href={home ? '#top' : '/'} aria-label="SenS Hotel & Spa, home"><img src="/img/logo.png" alt="SenS Hotel & Spa" /></a>
      <nav className={open ? 'open' : ''} aria-label="Main">
        {NAV.map(([id, l]) => <a key={id} href={href(id)} onClick={() => setOpen(false)}>{l}</a>)}
      </nav>
      <a className="btn hdr-btn" href={href('celebrate')}>Book your stay</a>
      <button className="menu" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-in">
        <a className="ftr-logo" href="/#top" aria-label="SenS Hotel & Spa"><img src="/img/logo.png" alt="SenS Hotel & Spa" /></a>
        <p>{contact.address}</p>
        <p><a href={`tel:${contact.tel}`}>{contact.phone}</a><br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
        <p className="ftr-links">
          <a href={contact.ig} target="_blank" rel="noopener">Instagram</a>
          <a href={contact.fb} target="_blank" rel="noopener">Facebook</a>
          <Link href="/policies" prefetch={false}>Policies</Link>
          <Link href="/privacy" prefetch={false}>Privacy</Link>
        </p>
        <div className="ftr-brands"><img src="/img/bw.png" alt="Best Western" /><img src="/img/wh.png" alt="WorldHotels" /></div>
      </div>
    </footer>
  );
}
