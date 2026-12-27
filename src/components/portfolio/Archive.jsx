import { useState } from 'react';
import { projects, img } from '../../data/projects';

const filters = [['all', 'All projects'], ['nightlife', 'Nightlife'], ['healthcare', 'Healthcare'], ['corporate', 'Corporate'], ['weddings', 'Weddings']];

export default function Archive() {
  const [active, setActive] = useState('all');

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
            <img src={img('1470229722913-7c0e2dbbafd3', 1600)} alt="Nightlife event production" />
            <span className="featured-tag">FEATURED PROJECT / 001</span>
          </div>
          <div className="featured-info">
            <div>
              <span className="mono">01 / NIGHTLIFE & ENTERTAINMENT</span>
              <h3>Own the<br />night.</h3>
              <p>A high-energy seasonal takeover built around music, atmosphere and a completely transformed venue.</p>
            </div>
            <a href="#contact" className="project-link">DISCUSS A SIMILAR PROJECT ↗</a>
          </div>
        </article>

        <div className="project-grid">
          {projects.map(([cat, photo, alt, title, tag], i) => (
            <article key={photo} className="project-card reveal" hidden={active !== 'all' && active !== cat}>
              <div className="project-image">
                <img src={img(photo, 1200)} alt={alt} />
                <span className="image-number">PROJECT / 00{i + 2}</span>
              </div>
              <div className="project-info">
                <div><h3>{title}</h3><p>{tag}</p></div>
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