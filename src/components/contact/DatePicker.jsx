import { useEffect, useRef, useState } from 'react';

export default function DatePicker({ value, onChange }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const first = new Date(today.getFullYear(), today.getMonth(), 1);

  const [open, setOpen] = useState(false);
  const [view, setView] = useState(first);
  const box = useRef(null);

  useEffect(() => {
    const close = e => {
      if (e.key === 'Escape' || (e.type === 'pointerdown' && !box.current.contains(e.target))) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  const y = view.getFullYear();
  const m = view.getMonth();
  const days = new Date(y, m + 1, 0).getDate();
  const format = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <span className="dp" ref={box}>
      <button type="button" className="dp-field" onClick={() => setOpen(!open)}>{value || 'date'}</button>
      {open && (
        <span className="dp-pop">
          <span className="dp-head">
            <button type="button" aria-label="Previous month" disabled={view <= first} onClick={() => setView(new Date(y, m - 1, 1))}>←</button>
            <span>{view.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
            <button type="button" aria-label="Next month" onClick={() => setView(new Date(y, m + 1, 1))}>→</button>
          </span>
          <span className="dp-grid">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <small key={d}>{d}</small>)}
            {Array.from({ length: view.getDay() }, (_, i) => <span key={'gap' + i} />)}
            {Array.from({ length: days }, (_, i) => {
              const date = new Date(y, m, i + 1);
              const label = format(date);
              return (
                <button type="button" key={label} disabled={date < today} className={value === label ? 'on' : ''}
                  onClick={() => { onChange(label); setOpen(false); }}>{i + 1}</button>
              );
            })}
          </span>
        </span>
      )}
    </span>
  );
}