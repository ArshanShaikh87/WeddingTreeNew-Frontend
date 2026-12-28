import { useRef } from 'react';
import useSite from '../../hooks/useSite';

const projects = [
  ['01', '1470229722913-7c0e2dbbafd3', 'Nightlife event production', 'NIGHTLIFE & ENTERTAINMENT', 'Own the night.', 'SEASONAL TAKEOVERS / CLUB PRODUCTION'],
  ['02', '1511632765486-a01980e01a18', 'Community engagement event', 'HEALTHCARE & WELLNESS', 'Move with purpose.', 'PUBLIC CAMPAIGNS / WALKATHONS'],
  ['03', '1511578314322-379afb476865', 'Corporate event experience', 'CORPORATE & BRANDS', 'Make an impression.', 'CONFERENCES / BRAND EXPERIENCES'],
  ['04', '1519741497674-611481863552', 'Bespoke wedding design', 'BESPOKE CELEBRATIONS', 'Celebrate your story.', 'WEDDING PLANNING / SPATIAL DESIGN'],
];

export default function Featured() {
  const site = useSite();
  const gallery = useRef(null);
  const drag = useRef({ active: false, x: 0, left: 0 });

  const move = dir => gallery.current.scrollBy({
    left: dir * gallery.current.clientWidth * 0.8, behavior: 'smooth',
  });

  const down = e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { active: true, x: e.clientX, left: gallery.current.scrollLeft };
    gallery.current.setPointerCapture(e.pointerId);
  };
  const drive = e => {
    const d = drag.current;
    if (d.active) gallery.current.scrollLeft = d.left - (e.clientX - d.x);
  };
  const stop = () => { drag.current.active = false; };

  return (
    <section className="featured" id="featured">
      <div className="container">
        <div className="featured-top reveal">
          <div>
            <div className="eyebrow mono">04 / THE EXPERIENCE ARCHIVE</div>
            <h2>Explore our<br />creative universe.</h2>
          </div>
          <p>Different environments. Different stories. Discover the types of experiences we bring to life.</p>
        </div>

        <div className="gallery-controls">
          <button aria-label="Previous project" onClick={() => move(-1)}>←</button>
          <button aria-label="Next project" onClick={() => move(1)}>→</button>
        </div>

        <div className="gallery-track" ref={gallery} onPointerDown={down} onPointerMove={drive} onPointerUp={stop} onPointerCancel={stop}>
          {projects.map(([num, photo, alt, category, title, caption]) => (
            <article key={num} className="gallery-card">
              <div className="gallery-image">
                <img src={site.image(['nightlife', 'healthcare', 'corporate', 'weddings'][Number(num) - 1], `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=1400&q=85`, 1400)} alt={alt} loading="lazy" />
                <div className="gallery-overlay">
                  <div>
                    <span>{num} / {category}</span>
                    <h3>{title}</h3>
                  </div>
                  <span className="index">{num}—04</span>
                </div>
              </div>
              <div className="gallery-caption">
                <span>{caption}</span>
                <span>PUNE / INDIA</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mono muted" style={{ marginTop: 18, textAlign: 'right' }}>DRAG OR USE ARROWS TO EXPLORE →</div>
      </div>
    </section>
  );
}