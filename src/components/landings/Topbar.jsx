import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/portfolio', 'Portfolio'],
  ['/contact', 'Contact'],
];

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="logo" onClick={close}>
          <img src="/logo.png" alt="The Wedding Tree" className="logo-img" />
          <span className="logo-text">
            THE WEDDING TREE
            <small>EVENTS / EXPERIENCES / PRODUCTIONS</small>
          </span>
        </Link>
        <div className={`top-nav${open ? ' open' : ''}`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={close}>{label}</NavLink>
          ))}
          <Link to="/contact" className="top-contact" onClick={close}>START A PROJECT ↗</Link>
        </div>
        <button className="menu-btn" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? '×' : '☰'}
        </button>
      </div>
    </nav>
  );
}