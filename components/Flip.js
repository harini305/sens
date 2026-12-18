'use client';
// Image card that turns over in 3D on hover; tap or Enter turns it on touch and keyboard.
import { useState } from 'react';

export default function Flip({ className = '', front, back, label }) {
  const [on, setOn] = useState(false);
  return (
    <div className={`flip ${on ? 'on' : ''} ${className}`} tabIndex={0} role="group" aria-label={label}
      onClick={(e) => { if (!e.target.closest('a,button')) setOn((v) => !v); }}
      onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) setOn((v) => !v); }}>
      <div className="flip-in">
        <div className="flip-f">{front}</div>
        <div className="flip-b">{back}</div>
      </div>
    </div>
  );
}
