import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import Topbar from '../components/landings/Topbar';
import ChapterNav from '../components/landings/ChapterNav';
import Hero from '../components/landings/Hero';
import Featured from '../components/landings/Featured';
import Footer from '../components/landings/Footer';
import InquiryModal from '../components/landings/InquiryModal';
import SectionIntro from '../components/shared/SectionIntro';
import WorldList from '../components/shared/WorldList';
import Statement from '../components/shared/Statement';
import CtaSection from '../components/shared/CtaSection';

const chapters = [
  ['home', '01 / INTRO'], ['about', '02 / ABOUT'], ['worlds', '03 / WORLDS'],
  ['featured', '04 / WORK'], ['contact', '05 / CONTACT'],
];

// Landing preview of the four worlds — links out to the Services details.
const worlds = [
  { num: '01', title: 'Nightlife & Seasonal Takeovers', text: "Club transformations, Halloween, Christmas and New Year's Eve productions.", href: '/services#nightlife' },
  { num: '02', title: 'Healthcare & Wellness Campaigns', text: 'Institutional activations, health awareness campaigns and community walkathons.', href: '/services#healthcare' },
  { num: '03', title: 'Corporate & Brand Experiences', text: 'Conferences, launches, brand activations and annual corporate galas.', href: '/services#corporate' },
  { num: '04', title: 'Bespoke Wedding Experiences', text: 'Luxury celebrations, spatial design and curated wedding productions.', href: '/services#weddings' },
];

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  useReveal();

  return (
    <>
      <Topbar />
      <ChapterNav items={chapters} labels />
      <Hero />

      <SectionIntro id="about" index="02 / THE COMPANY"
        title={<>We work across<br />different <span>worlds.</span><br />We think in experiences.</>}>
        <p>The Wedding Tree is a Pune-based event management and experiential production company. Our work spans entertainment, healthcare, corporate environments and bespoke celebrations.</p>
        <p>We approach every assignment as its own environment, with its own audience, purpose and personality. From creative direction to on-ground execution, we bring the moving parts together.</p>
        <div className="intro-foot">
          <div><strong>04</strong><span>Creative verticals</span></div>
          <div><strong>360°</strong><span>Production approach</span></div>
          <div><strong>PUNE</strong><span>Our home base</span></div>
        </div>
      </SectionIntro>

      <section className="worlds" id="worlds">
        <div className="container">
          <div className="worlds-header reveal">
            <div>
              <div className="eyebrow mono">03 / THE EXPERIENCE MAP</div>
              <h2>Four distinct<br />creative worlds.</h2>
            </div>
            <p>Different formats. Different audiences. A single production mindset built around the nature of each experience.</p>
          </div>
          <WorldList items={worlds} />
        </div>
      </section>

      <Featured />

      <Statement eyebrow="OUR CREATIVE PHILOSOPHY"
        title={<>Every space has a story.<br />Every moment has a <span>purpose.</span></>}
        text="We believe great event production is about more than putting things together. It is about understanding how people should feel when they are part of an experience." />

      <CtaSection className="contact" topLeft="05 / YOUR NEXT CHAPTER" topRight="PUNE — INDIA"
        title={<>WHAT WILL<br />WE CREATE<br /><span style={{ color: '#fff' }}>TOGETHER?</span></>}
        text="An ambitious campaign, a memorable celebration, a brand experience or something entirely different. Let's talk about it."
        action={<button className="contact-button" onClick={() => setModalOpen(true)}>START A PROJECT ↗</button>} />

      <Footer />
      <InquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
