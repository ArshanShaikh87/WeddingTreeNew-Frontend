import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import useSite from '../hooks/useSite';
import Topbar from '../components/landings/Topbar';
import Footer from '../components/landings/Footer';
import InquiryModal from '../components/landings/InquiryModal';
import ChapterNav from '../components/landings/ChapterNav';
import Archive from '../components/portfolio/Archive';
import SectionIntro from '../components/shared/SectionIntro';
import Statement from '../components/shared/Statement';
import CtaSection from '../components/shared/CtaSection';
import { img } from '../data/projects';
import './portfolio.css';

const chapters = [
  ['home', '01 / INTRO'], ['about', '02 / APPROACH'], ['archive', '03 / WORK'],
  ['statement', '04 / ETHOS'], ['contact', '05 / CONTACT'],
];

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const site = useSite();
  useReveal();

  return (
    <>
      <Topbar />
      <div className="pf">
        <ChapterNav items={chapters} />
        <header className="hero" id="home">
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
              <img src={site.image('portfolioHero', img('1514525253161-7a46d19cd819', 1500), 1500)} alt="Immersive live event" />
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

        <SectionIntro id="about" className="intro" index="01 / OUR APPROACH"
          title={<>Different worlds.<br />One <span>creative vision.</span></>}>
          <p>Every event has its own energy, audience and purpose. We bring creative direction, production and on-ground execution together to shape experiences that stay with people long after the moment has passed.</p>
          <div className="intro-stats">
            <div><strong>04</strong><small>Creative verticals</small></div>
            <div><strong>360°</strong><small>Production approach</small></div>
            <div><strong>PUNE</strong><small>Our home base</small></div>
          </div>
        </SectionIntro>

        <Archive />

        <Statement id="statement" eyebrow="THE THINKING BEHIND THE WORK"
          title={<>We don't just produce events.<br />We create <span>how they feel.</span></>}
          text="From the first idea to the final detail, every decision is made to bring people, place and purpose together." />

        <CtaSection className="cta" topLeft="03 / YOUR NEXT CHAPTER" topRight="PUNE — INDIA"
          title={<>LET'S MAKE<br />SOMETHING <span>MATTER.</span></>}
          text="Have a campaign, celebration or ambitious idea in mind? Tell us what you're imagining. We'll help bring it to life."
          action={<button className="cta-button" onClick={() => setOpen(true)}>START A PROJECT ↗</button>} />
      </div>
      <Footer />
      <InquiryModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
