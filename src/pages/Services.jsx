import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import Topbar from '../components/landings/Topbar';
import PortalHero from '../components/landings/PortalHero';
import Marquee from '../components/landings/Marquee';
import Contact from '../components/landings/Contact';
import Footer from '../components/landings/Footer';
import InquiryModal from '../components/landings/InquiryModal';
import { worlds } from '../data/worlds';
import { planning, onDay } from '../data/services';

const all = [...planning, ...onDay];

export default function Services() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(0);
  const [, name, text, list] = all[tab];
  useReveal();

  return (
    <>
      <Topbar />
      <PortalHero label="OUR SERVICES" lines="Every kind of" accent="celebration."
        text="Club nights, walkathons, hospital events, brand experiences and weddings."
        images={worlds.map(w => w.image)} />
      <Marquee />

      {worlds.map((w, i) => (
        <section key={w.id} id={w.id} className={`sw${i % 2 ? ' flip' : ''}`}>
          <div className="container sw-grid reveal">
            <div className="sw-img"><img src={w.image} alt={w.title} loading="lazy" /></div>
            <div>
              <span className="sw-num">0{i + 1}</span>
              <div className="eyebrow mono">{w.title}</div>
              <h2>{w.line}</h2>
              <p>{w.text}</p>
              <div className="sw-tags">{w.tags.map(t => <span key={t}>{t}</span>)}</div>
            </div>
          </div>
        </section>
      ))}

      <section className="statement">
        <div className="container statement-inner reveal">
          <div className="eyebrow mono" style={{ justifyContent: 'center' }}>RECENT PRODUCTION / PUNE</div>
          <h2>Tokyo Drift <span>2.0</span></h2>
          <p>Organised in Pune by The Wedding Tree.</p>
          <div className="td-strip">
            {[1, 2, 3].map(n => <div key={n}><img src={`/images/tokyo-${n}.jpg`} alt={`Tokyo Drift 2.0 photo ${n}`} /></div>)}
          </div>
        </div>
      </section>

      <section className="ab-section ab-dark">
        <div className="container">
          <h2>Wedding services, in detail</h2>
          <div className="wt">
            <div className="wt-list">
              {all.map(([id, title], i) => (
                <button key={id} className={i === tab ? 'on' : ''} onClick={() => setTab(i)}>{title}</button>
              ))}
            </div>
            <div key={tab} className="wt-panel fade">
              <h3>{name}</h3>
              <p>{text}</p>
              <ul>{list.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <Contact onStart={() => setOpen(true)} />
      <Footer />
      <InquiryModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}