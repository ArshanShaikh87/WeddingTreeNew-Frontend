import { useState } from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../hooks/useReveal';
import useSite from '../hooks/useSite';
import Topbar from '../components/landings/Topbar';
import Footer from '../components/landings/Footer';
import InquiryModal from '../components/landings/InquiryModal';
import ChapterNav from '../components/landings/ChapterNav';
import SectionHead from '../components/shared/SectionHead';
import WorldList from '../components/shared/WorldList';
import CtaSection from '../components/shared/CtaSection';
import './services.css';

const pic = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?w=${w}&q=85`;
const chapters = ['home', 'services', 'nightlife', 'healthcare', 'corporate', 'weddings', 'capabilities', 'process', 'contact'].map(id => [id, id]);

// id, name, summary, photo, caption, world, heading, gold heading, text, tags, button
const worlds = [
  ['nightlife', 'Nightlife & Seasonal Takeovers', 'Atmospheric celebrations, immersive club transformations and seasonal productions.', '1470229722913-7c0e2dbbafd3', 'NIGHTLIFE & SEASONAL', 'THE AFTER DARK WORLD', 'Make the night', 'unforgettable.', 'We transform nightlife spaces into immersive environments where atmosphere, visual storytelling and entertainment come together. From seasonal takeovers to high-energy celebrations, every detail contributes to the experience.', ['CLUB TRANSFORMATIONS', 'CLUB PARTIES', 'HALLOWEEN', 'CHRISTMAS', "NEW YEAR'S EVE", 'SEASONAL EVENTS'], 'Create an experience'],
  ['healthcare', 'Healthcare & Wellness', 'Community engagement, awareness campaigns and meaningful public experiences.', '1511632765486-a01980e01a18', 'HEALTHCARE & WELLNESS', 'THE COMMUNITY WORLD', 'Experiences', 'with purpose.', 'We create engaging public and institutional experiences that bring communities together around health and wellness. Our work turns important messages into approachable, participative experiences.', ['HEALTH AWARENESS', 'INSTITUTIONAL ACTIVATIONS', 'COMMUNITY EVENTS', 'WALKATHONS', "WOMEN'S DAY", 'HEALTH DAYS'], 'Build something meaningful'],
  ['corporate', 'Corporate & Brand Experiences', 'Conferences, launches, activations and thoughtfully produced corporate events.', '1505373877841-8d25f7d46678', 'CORPORATE & BRAND', 'THE BRAND WORLD', 'Bring your', 'brand to life.', 'From corporate gatherings to brand-led experiences, we create environments that bring people, ideas and organisations together. Every production is shaped around its purpose and audience.', ['CONFERENCES', 'PRODUCT LAUNCHES', 'BRAND ACTIVATIONS', 'CORPORATE GALAS'], 'Plan your next event'],
  ['weddings', 'Bespoke Wedding Experiences', 'Personal celebrations shaped through spatial design and curated production.', '1519741497674-611481863552', 'BESPOKE WEDDINGS', 'THE CELEBRATION WORLD', 'Your story.', 'Your celebration.', 'No two celebrations should feel the same. We bring together creative vision, spatial design and curated production to shape wedding experiences that feel personal, expressive and memorable.', ['LUXURY CELEBRATIONS', 'SPATIAL DESIGN', 'CURATED PRODUCTIONS', 'BESPOKE EXPERIENCES'], 'Create your celebration'],
];
const capabilities = [
  ['Creative Direction', 'Defining the concept, atmosphere and creative vision behind every experience.'],
  ['Experience Design', "Shaping the environment and experience around the event's identity and purpose."],
  ['Spatial Thinking', 'Considering how people interact with the space and move through an event.'],
  ['Event Production', 'Bringing the creative vision together through a coordinated production approach.'],
  ['On-ground Execution', 'Taking the plan from concept to the live event experience.'],
  ['360° Approach', 'Connecting creative direction and execution into one considered experience.'],
];
const steps = [
  ['DISCOVER', 'Understand', 'We begin by understanding the brief, audience, objectives and vision.'],
  ['IMAGINE', 'Conceptualise', 'We shape the creative direction and develop the experience concept.'],
  ['CREATE', 'Produce', 'The concept moves into planning, coordination and production.'],
  ['EXPERIENCE', 'Execute', 'The vision comes to life through the final on-ground experience.'],
];

export default function Services() {
  const [open, setOpen] = useState(false);
  const site = useSite();
  useReveal();

  return (
    <>
      <Topbar />
      <div className="ps">
        <ChapterNav items={chapters} />

        <section className="services-hero" id="home">
          <div className="hero-inner">
            <div className="hero-copy reveal">
              <div className="eyebrow">THE EVENT ATLAS / WHAT WE DO</div>
              <h1>WE CREATE <span>EXPERIENCES.</span></h1>
              <p>From immersive celebrations to large-scale brand experiences, we bring ideas to life through thoughtful creative direction, distinctive spaces and meaningful execution.</p>
              <div className="hero-actions">
                <a href="#services" className="primary-link">Explore our services <span>↘</span></a>
                <Link to="/portfolio" className="text-link">Discover our world ↗</Link>
              </div>
            </div>
            <div className="hero-visual reveal">
              <img src={site.image('servicesHero', pic('1507504031003-b417219a0fde', 1000), 1000)} alt="Elegant event setup" />
              <span className="visual-index">01 — 04 / THE EXPERIENCE</span>
            </div>
          </div>
          <div className="hero-footer"><span>PUNE, INDIA</span><span>CREATIVE DIRECTION TO EXECUTION</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="worlds" id="services">
          <div className="container">
            <SectionHead className="worlds-header" label="02 / OUR EXPERTISE" title="Four creative worlds."><p>Each category has its own energy, audience and story. Our approach adapts to every experience.</p></SectionHead>
            <WorldList items={worlds.map(([id, name, summary], i) => ({ num: `0${i + 1}`, title: name, text: summary, href: `#${id}` }))} />
          </div>
        </section>

        {worlds.map(([id, , , photo, caption, world, h, gold, text, tags, button], i) => (
          <section key={id} id={id} className={`service-detail${i % 2 ? ' alt' : ''}`}>
            <div className={`container detail-grid${i % 2 ? ' reverse' : ''}`}>
              <div className="detail-image reveal">
                <img src={site.image(id, pic(photo))} alt={caption} />
                <span className="image-caption">0{i + 1} / {caption}</span>
              </div>
              <div className="detail-content reveal">
                <span className="detail-number">0{i + 1} — {world}</span>
                <h2>{h} <span>{gold}</span></h2>
                <p>{text}</p>
                <div className="service-tags">{tags.map(t => <span key={t}>{t}</span>)}</div>
                <a href="#contact" className="detail-link">{button} ↗</a>
              </div>
            </div>
          </section>
        ))}

        <section className="capabilities" id="capabilities">
          <div className="container">
            <SectionHead className="capabilities-heading" label="03 / HOW WE BRING IT TO LIFE" title={<>One vision.<br />Many moving parts.</>}><p>A connected approach from the first creative thought to the final on-ground detail.</p></SectionHead>
            <div className="capability-grid">
              {capabilities.map(([t, d], i) => <div key={t} className="capability-item reveal"><span className="mono">CAPABILITY / 0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        <section className="process" id="process">
          <div className="container">
            <SectionHead className="process-top" label="04 / THE JOURNEY" title={<>From thought<br />to experience.</>}><p>Every project has its own journey. Our process gives every idea a clear direction and a considered path forward.</p></SectionHead>
            <div className="process-grid">
              {steps.map(([tag, t, d], i) => <div key={t} className="process-item reveal"><span className="number">0{i + 1} / {tag}</span><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        <CtaSection className="contact" topLeft="06 / LET'S BEGIN" topRight="PUNE — INDIA"
          title={<>Have an idea?<br /><span>Let's create it.</span></>}
          text="Tell us what you're imagining. Let's explore how we can turn your next event into an experience worth remembering."
          action={<button className="contact-button" onClick={() => setOpen(true)}>Start a conversation <span>↗</span></button>} />
      </div>
      <Footer />
      <InquiryModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
