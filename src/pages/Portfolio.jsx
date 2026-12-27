import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import Topbar from '../components/landings/Topbar';
import Footer from '../components/landings/Footer';
import InquiryModal from '../components/landings/InquiryModal';
import Archive from '../components/portfolio/Archive';
import { img } from '../data/projects';
import './portfolio.css';

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  useReveal();

  return (
    <>
      <Topbar />
      <div className="pf">
        <header className="hero">
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow mono">THE EXPERIENCE ARCHIVE / 2026</div>
              <h1>A collection<br />of moments.<br /><span>Made lasting.</span></h1>
              <p>A look into the worlds we create. From high-energy nights and purposeful public campaigns to considered brand experiences and celebrations.</p>
              <div className="hero-meta">
                <a href="#archive">EXPLORE PROJECTS ↗</a>
                <span>SELECTED WORK / 001—012</span>
              </div>
            </div>
            <div className="hero-visual reveal">
              <img src={img('1514525253161-7a46d19cd819', 1500)} alt="Immersive live event" />
              <div className="visual-caption">
                <span>THE ART OF EXPERIENCE</span>
                <h3>Beyond the expected.</h3>
              </div>
              <div className="visual-index">TWT<br />2026</div>
            </div>
          </div>
          <div className="hero-bottom mono">
            <span>INDEPENDENT EVENT PRODUCTION HOUSE</span><span>PUNE / INDIA</span><span>SCROLL TO EXPLORE ↓</span>
          </div>
        </header>

        <section className="intro" id="about">
          <div className="container intro-grid reveal">
            <div className="intro-index">01 / OUR APPROACH</div>
            <div>
              <h2>Different worlds.<br />One <span>creative vision.</span></h2>
              <p>Every event has its own energy, audience and purpose. We bring creative direction, production and on-ground execution together to shape experiences that stay with people long after the moment has passed.</p>
              <div className="intro-stats">
                <div><strong>04</strong><small>Creative verticals</small></div>
                <div><strong>360°</strong><small>Production approach</small></div>
                <div><strong>PUNE</strong><small>Our home base</small></div>
              </div>
            </div>
          </div>
        </section>

        <Archive />

        <section className="statement">
          <div className="container reveal">
            <div className="eyebrow mono">THE THINKING BEHIND THE WORK</div>
            <h2>We don't just produce events.<br />We create <span>how they feel.</span></h2>
            <p>From the first idea to the final detail, every decision is made to bring people, place and purpose together.</p>
          </div>
        </section>

        <section className="cta" id="contact">
          <div className="container reveal">
            <div className="cta-top mono"><span>03 / YOUR NEXT CHAPTER</span><span>PUNE — INDIA</span></div>
            <h2>LET'S MAKE<br />SOMETHING <span>MATTER.</span></h2>
            <div className="cta-bottom">
              <p>Have a campaign, celebration or ambitious idea in mind? Tell us what you're imagining. We'll help bring it to life.</p>
              <button className="cta-button" onClick={() => setOpen(true)}>START A PROJECT ↗</button>
            </div>
          </div>
        </section>
      </div>
      <Footer />
      <InquiryModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}