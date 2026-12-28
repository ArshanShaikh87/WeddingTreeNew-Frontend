import { useState } from 'react';
import useProjects from '../../hooks/useProjects';

const filters = [['all', 'All projects'], ['nightlife', 'Nightlife'], ['healthcare', 'Healthcare'], ['corporate', 'Corporate'], ['weddings', 'Weddings']];

export default function Archive() {
  const [active, setActive] = useState('all');
  const { featured, items } = useProjects();

  return (
    <section className="archive" id="archive">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow mono">02 / SELECTED WORK</div>
            <h2 className="section-title">The experience<br /><span>archive.</span></h2>
          </div>
          <p>A selection of environments, gatherings and stories brought to life by The Wedding Tree.</p>
        </div>

        <div className="filters reveal">
          {filters.map(([key, label]) => (
            <button key={key} className={`filter${active === key ? ' active' : ''}`} onClick={() => setActive(key)}>{label}</button>
          ))}
        </div>

        <article className="featured-project reveal">
          <div className="featured-image">
<img src={featured.src} alt={featured.alt} style={{ objectPosition: featured.position }} />
<span className="featured-tag">FEATURED PROJECT / 001</span>
          </div>
          <div className="featured-info">
<div>
  <span className="mono">01 / {featured.tag}</span>
  <h3>{featured.title}</h3>
  <p>{featured.description}</p>
</div>
            <a href="#contact" className="project-link">DISCUSS A SIMILAR PROJECT ↗</a>
          </div>
        </article>

        <div className="project-grid">
{items.map((p, i) => (
  <article key={p.id} className="project-card" hidden={active !== 'all' && active !== p.category}>
    <div className="project-image">
      <img src={p.src} alt={p.alt} style={{ objectPosition: p.position }} />
      <span className="image-number">PROJECT / {String(i + 2).padStart(3, '0')}</span>
    </div>
    <div className="project-info">
      <div><h3>{p.title}</h3><p>{p.tag}</p></div>
      <span className="arrow">↗</span>
    </div>
  </article>
))}
        </div>

        <div className="load-row">
          <button className="load-btn" onClick={() => alert('Add more verified projects to the portfolio archive.')}>VIEW ALL PROJECTS ↗</button>
        </div>
      </div>
    </section>
  );
}