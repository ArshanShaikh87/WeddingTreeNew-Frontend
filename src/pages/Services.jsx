import { useState } from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../hooks/useReveal';
import Topbar from '../components/landings/Topbar';
import Contact from '../components/landings/Contact';
import Footer from '../components/landings/Footer';
import InquiryModal from '../components/landings/InquiryModal';
import { planning, onDay } from '../data/services';

function Group({ label, title, items, dark }) {
  return (
    <section className={`ab-section${dark ? ' ab-dark' : ''}`}>
      <div className="container">
        <div className="eyebrow mono">{label}</div>
        <h2 className="sv-title">{title}</h2>
        {items.map(([id, name, text, list]) => (
          <div key={id} id={id} className="sv-row reveal">
            <div>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
            <ul>{list.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Services() {
  const [open, setOpen] = useState(false);
  useReveal();

  return (
    <>
      <Topbar />
      <header className="ab-section ab-hero">
        <div className="container reveal">
          <div className="eyebrow mono">OUR SERVICES</div>
          <h1>From first invite<br />to <span>last goodbye.</span></h1>
          <p>End-to-end wedding planning and on-day management, handled by one team.</p>
          <div className="sv-chips">
            {[...planning, ...onDay].map(([id, name]) => (
              <Link key={id} to={`#${id}`}>{name}</Link>
            ))}
          </div>
        </div>
      </header>

      <Group label="BEFORE THE WEDDING" title="Planning & preparation" items={planning} dark />
      <Group label="DURING THE WEDDING" title="On-day management" items={onDay} />

      <section className="ab-section ab-dark">
        <div className="container reveal">
          <h2>Beyond weddings</h2>
          <p>We also produce nightlife takeovers, healthcare and wellness campaigns, and corporate and brand experiences.</p>
        </div>
      </section>

      <Contact onStart={() => setOpen(true)} />
      <Footer />
      <InquiryModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}