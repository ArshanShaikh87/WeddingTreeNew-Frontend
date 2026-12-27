import { useState } from 'react';

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <a href="#home" className="logo">
          THE WEDDING TREE
          <small>EVENTS / EXPERIENCES / PRODUCTIONS</small>
        </a>
        <div className={`top-nav${open ? ' open' : ''}`}>
          <a href="#about" onClick={close}>About</a>
          <a href="#worlds" onClick={close}>Services</a>
          <a href="#featured" onClick={close}>Portfolio</a>
          <a href="#contact" onClick={close}>Contact</a>
          <a href="#contact" className="top-contact" onClick={close}>START A PROJECT ↗</a>
        </div>
        <button className="menu-btn" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? '×' : '☰'}
        </button>
      </div>
    </nav>
  );
}