'use client';
import { rooms } from '../lib/content';
import Flip from './Flip';

export default function Rest({ ask }) {
  return (
    <section className="sec rest" id="rest">
      <div className="in">
        <div className="rest-head" data-rv>
          <h2>Three ways to rest</h2>
          <p>Every room is non-smoking, with high-speed Wi-Fi, a pillow menu and SenS yukata bathrobes. Turn a card to see what each one adds.</p>
        </div>
        <div className="rooms">
          {rooms.map((r) => (
            <Flip key={r.name} className="room" label={r.name}
              front={<>
                <img src={r.img} alt={r.name} loading="lazy" />
                <div className="room-cap"><h3>{r.name}</h3><p>{r.line}</p></div>
              </>}
              back={<>
                <h3>{r.name}</h3>
                <ul>{r.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                <button className="btn" onClick={() => ask(`${r.name} stay`)}>Ask for this room</button>
              </>} />
          ))}
        </div>
      </div>
    </section>
  );
}
