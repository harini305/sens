'use client';
import { useEffect, useMemo, useState } from 'react';
import { weddings, offers, contact } from '../lib/content';

export default function Celebrate({ topic, setTopic }) {
  const [tab, setTab] = useState('w');
  const [today, setToday] = useState('2026-12-18');
  useEffect(() => { setToday(new Date().toISOString().slice(0, 10)); }, []);
  const live = useMemo(() => offers.filter((o) => o.until >= today), [today]);
  const list = tab === 'w' ? weddings : live.slice(0, 4);
  const [f, setF] = useState({ name: '', date: '', guests: '2' });
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const msg = `Hello SenS Hotel & Spa,\nI would like to ask about: ${topic || 'a stay'}.\nName: ${f.name}\nDate: ${f.date || 'flexible'}\nGuests: ${f.guests}`;

  return (
    <section className="sec last cel" id="celebrate">
      <div className="in">
        <div className="cel-pick" data-rv>
          <h2>Celebrate and book</h2>
          <div className="tabs" role="tablist" aria-label="Weddings or seasonal offers">
            <button role="tab" aria-selected={tab === 'w'} className={tab === 'w' ? 'on' : ''} onClick={() => setTab('w')}>Weddings</button>
            <button role="tab" aria-selected={tab === 'o'} className={tab === 'o' ? 'on' : ''} onClick={() => setTab('o')}>This season</button>
          </div>
          <div className="packs">
            {list.map((p) => (
              <button key={p.name} className={`pack ${topic === p.name ? 'on' : ''}`} onClick={() => setTopic(p.name)} title={p.inc}>
                <span className="pack-ph"><img src={p.img} alt="" loading="lazy" /></span>
                <span className="pack-t"><strong>{p.name}</strong><span>{p.price}</span></span>
              </button>
            ))}
          </div>
        </div>
        <form className="ask" data-rv onSubmit={(e) => e.preventDefault()} aria-label="Enquiry">
          <h3>Your enquiry</h3>
          <p className="ask-lead">Pick a package, room or ballroom setup and it lands here, or call <a href={`tel:${contact.tel}`}>{contact.phone}</a>.</p>
          <label>About<textarea rows={2} value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="A stay, a room, an event… add any note" /></label>
          <div className="row3">
            <label>Name<input value={f.name} onChange={up('name')} autoComplete="name" /></label>
            <label>Guests<input type="number" min="1" value={f.guests} onChange={up('guests')} /></label>
            <label>Date<input type="date" value={f.date} onChange={up('date')} /></label>
          </div>
          <div className="btns">
            <a className="btn" href={`https://wa.me/${contact.wa}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener">Send by WhatsApp</a>
            <a className="btn ghost-d" href={`mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry: ${topic || 'a stay'}`)}&body=${encodeURIComponent(msg)}`}>Send by email</a>
          </div>
          <p className="small">{contact.address} · <a href={contact.map} target="_blank" rel="noopener">Directions</a></p>
        </form>
      </div>
    </section>
  );
}
