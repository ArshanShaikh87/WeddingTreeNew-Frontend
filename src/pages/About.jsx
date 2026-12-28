import { Link } from 'react-router-dom';
import useReveal from '../hooks/useReveal';
import Topbar from '../components/landings/Topbar';
import Footer from '../components/landings/Footer';
import './about.css';

const pic = (id, w = 1000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;

const opening = [
  ['01 / OUR MINDSET', 'Think beyond formats.', 'We look at the bigger picture before deciding what an event should become.'],
  ['02 / OUR APPROACH', 'Build with intention.', 'Every detail, interaction and space serves a purpose.'],
  ['03 / OUR OUTCOME', 'Leave an impression.', "The best experiences continue to live in people's memories."],
];
const dna = [
  ['✳', 'Imagination', 'We challenge the obvious and explore what an experience could become.'],
  ['◈', 'Intention', 'Every creative decision begins with understanding the purpose behind it.'],
  ['⌘', 'Precision', 'Strong execution comes from planning, coordination and attention to detail.'],
  ['∞', 'Connection', 'We design moments that bring people together and create lasting memories.'],
];
const worlds = [
  ['1470229722913-7c0e2dbbafd3', 'Nightlife', '01 / NIGHTLIFE', 'Own the night.', 'Entertainment / Seasonal Takeovers / Club Productions'],
  ['1511632765486-a01980e01a18', 'Community', '02 / HEALTHCARE', 'Move with purpose.', 'Awareness / Community Campaigns / Wellness'],
  ['1511578314322-379afb476865', 'Corporate', '03 / CORPORATE', 'Make an impression.', 'Conferences / Brand Activations / Launches'],
  ['1519741497674-611481863552', 'Wedding', '04 / CELEBRATIONS', 'Celebrate your story.', 'Weddings / Bespoke Design / Celebrations'],
];

function Head({ cls, label, title, text }) {
  return (
    <div className={`${cls} head reveal`}>
      <div><div className="eyebrow mono">{label}</div><h2>{title}</h2></div>
      <p>{text}</p>
    </div>
  );
}

export default function About() {
  useReveal();

  return (
    <>
      <Topbar />
      <div className="pa">
        <header className="hero">
          <div className="hero-inner">
            <div className="hero-copy reveal">
              <div className="eyebrow mono">THE PEOPLE BEHIND THE EXPERIENCE</div>
              <h1>NOT JUST<br />EVENTS.<br /><span>FEELINGS.</span></h1>
              <p>We are The Wedding Tree. A creative production house bringing people, places and ideas together through experiences that stay long after the moment has passed.</p>
              <div className="hero-bottom">
                <a href="#story">DISCOVER OUR STORY ↓</a>
                <span className="mono muted">PUNE / INDIA</span>
              </div>
            </div>
            <div className="hero-visual reveal">
              <div className="hero-image">
                <img src={pic('1511795409834-ef04bbd61622', 1200)} alt="An immersive celebration" />
                <div className="image-index">
                  <span className="mono gold">THE WEDDING TREE / 001</span>
                  <strong>Designed to be felt.</strong>
                </div>
              </div>
              <div className="stamp">INDEPENDENT<br />CREATIVE<br />PRODUCTION<br />EST. PUNE</div>
            </div>
          </div>
          <div className="hero-number mono">ABOUT THE COMPANY — 01 / 06</div>
        </header>

        <section className="opening" id="story">
          <div className="container">
            <div className="opening-top reveal">
              <h2>We don't just organise events. We <span>create environments</span> where extraordinary things happen.</h2>
              <p className="opening-side">Every brief is a different world. Every audience is a different story. Our job is to bring them together into one unforgettable experience.</p>
            </div>
            <div className="opening-bottom reveal">
              {opening.map(([n, t, d]) => <div key={n} className="opening-item"><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        <section className="story">
          <div className="container">
            <Head cls="story-header" label="01 / THE WAY WE SEE THINGS" title={<>A different<br />way to create.</>} text="One idea can become a celebration, a movement, a campaign or an entirely new experience." />
            <div className="story-grid reveal">
              <div className="story-photo">
                <img src={pic('1505236858219-8359eb29e329', 1200)} alt="Event production environment" />
                <div className="story-caption"><span>BEHIND EVERY GREAT MOMENT</span><h3>There is a bigger picture.</h3></div>
              </div>
              <div className="story-text">
                <div className="mono gold">MORE THAN WHAT YOU SEE</div>
                <h3 className="big">The magic is in everything <span>working together.</span></h3>
                <p>An event is never just a venue, a stage or a gathering. It is a combination of people, atmosphere, creative ideas and countless moving parts.</p>
                <p>We bring these elements together through creative direction, production planning, design and on-ground execution.</p>
                <p>Our focus is simple: make every experience feel considered, connected and memorable.</p>
                <span className="story-tag">IDEA → DESIGN → EXPERIENCE</span>
              </div>
            </div>
          </div>
        </section>

        <section className="philosophy">
          <div className="container">
            <Head cls="philosophy-header" label="02 / WHAT DRIVES US" title={<>Our creative<br />DNA.</>} text="Four principles shape the way we approach every assignment." />
            <div className="philosophy-grid reveal">
              {dna.map(([s, t, d]) => <div key={t} className="philosophy-card"><div className="symbol">{s}</div><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        <section className="founder">
          <div className="container">
            <Head cls="founder-header" label="03 / THE PERSON BEHIND THE VISION" title={<>The mind<br />behind the <span className="gold">moments.</span></>} text="Every creative journey has a person who believes in the idea before the world gets to experience it." />
            <div className="founder-grid reveal">
              <div className="founder-portrait">
                <img src="/images/founder.jpg" alt="Tosif Shaikh — Founder of The Wedding Tree" />
                <div className="founder-photo-label">THE WEDDING TREE / FOUNDER</div>
              </div>
              <div className="founder-content">
                <span className="role">FOUNDER & CREATIVE LEAD</span>
                <h3>Tosif <span>Shaikh.</span></h3>
                <p>Behind The Wedding Tree is Tosif Shaikh, whose vision brings together creativity, people and experiences.</p>
                <p>With a belief in the power of meaningful experiences, he leads the vision of creating events that go beyond conventional formats.</p>
                <p>From understanding an idea to bringing it to life, his approach is centred around creative thinking, thoughtful planning and execution.</p>
                <div className="founder-quote"><p>"Every experience begins with an idea worth bringing to life."</p></div>
                <div className="founder-signature"><strong>Tosif Shaikh</strong><span>FOUNDER — THE WEDDING TREE</span></div>
              </div>
            </div>
            <div className="founder-bottom mono"><span>ONE VISION / MANY EXPERIENCES</span><span>THE WEDDING TREE — PUNE, INDIA</span></div>
          </div>
        </section>

        <section className="worlds" id="worlds">
          <div className="container">
            <Head cls="worlds-title" label="03 / OUR CREATIVE UNIVERSE" title={<>Different worlds.<br />One mindset.</>} text="Our work moves across industries, audiences and experiences. Explore our four creative worlds." />
            <div className="world-grid">
              {worlds.map(([id, alt, n, t, d]) => (
                <article key={id} className="world-card reveal">
                  <img src={pic(id)} alt={alt} />
                  <div className="world-info"><span>{n}</span><h3>{t}</h3><p>{d}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="final">
          <div className="container final-inner reveal">
            <div className="eyebrow mono" style={{ justifyContent: 'center' }}>THE THING WE BELIEVE IN</div>
            <h2>People may forget<br />what they saw.<br />But they remember<br /><span>how they felt.</span></h2>
            <p>That is the difference we want to make. Not just creating events, but creating moments worth remembering.</p>
          </div>
        </section>

        <section className="cta" id="contact">
          <div className="container">
            <div className="cta-top mono"><span>04 / THE NEXT EXPERIENCE</span><span>PUNE — INDIA</span></div>
            <h2>LET'S MAKE<br />SOMETHING<br /><span>MATTER.</span></h2>
            <div className="cta-bottom">
              <p>Have an idea, an ambitious brief or something completely different in mind? We'd love to hear about it.</p>
              <Link to="/contact">START A CONVERSATION ↗</Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}