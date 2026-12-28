import useSite from '../../hooks/useSite';

export default function Hero() {
  const site = useSite();

  return (
    <header className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-copy reveal">
          <div className="eyebrow mono">PUNE / INDIA — CREATIVE PRODUCTION</div>
          <h1>EVERY<br />EVENT HAS<br />A <span>WORLD.</span></h1>
          <p>We create environments, experiences and moments that bring people together. From the energy of nightlife to the purpose of city-wide campaigns.</p>
          <div className="hero-actions">
            <a href="#worlds" className="primary-btn">EXPLORE THE ATLAS ↗</a>
            <a href="#featured" className="text-link">VIEW OUR WORK ↓</a>
          </div>
        </div>

        <div className="portal-wrap reveal">
          <div className="portal-cross one">✳</div>
          <div className="portal">
            <div className="portal-image">
              <img src={site.image('homeHero', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85')} alt="Immersive event experience" />
            </div>
            <div className="portal-label">
              <span>THE ART OF EXPERIENCE</span>
              <h3>Beyond the expected.</h3>
            </div>
          </div>
          <div className="portal-orbit">TWT<br />2026</div>
          <div className="portal-cross two">✳</div>
        </div>
      </div>

      <div className="hero-footer mono">
        <span>INDEPENDENT EVENT PRODUCTION HOUSE</span>
        <span>EXPERIENCES / 001—004</span>
        <span>SCROLL TO DISCOVER ↓</span>
      </div>
    </header>
  );
}