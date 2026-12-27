import { useState } from 'react';
import { Link } from 'react-router-dom';
export default function Topbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="logo">
  THE WEDDING TREE
  <small>EVENTS / EXPERIENCES / PRODUCTIONS</small>
</Link>
<div className={`top-nav${open ? ' open' : ''}`}>
  <Link to="/about" onClick={close}>About</Link>
  <Link to="/services" onClick={close}>Services</Link>
  <Link to="/portfolio" onClick={close}>Portfolio</Link>
  <Link to="/contact" onClick={close}>Contact</Link>
  <Link to="#contact" className="top-contact" onClick={close}>START A PROJECT ↗</Link>
</div>
        <button className="menu-btn" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? '×' : '☰'}
        </button>
      </div>
    </nav>
  );
}