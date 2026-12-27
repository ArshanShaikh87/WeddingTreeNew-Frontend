import { useEffect, useState } from 'react';

export default function PortalHero({ label, lines, accent, text, images }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % images.length), 3500);
    return () => clearInterval(t);
  }, [images.length]);

  return (
    <header className="hero">
      <div className="hero-inner">
        <div className="hero-copy reveal">
          <div className="eyebrow mono">{label}</div>
          <h1>{lines}<span>{accent}</span></h1>
          <p>{text}</p>
        </div>
        <div className="portal-wrap reveal">
          <div className="portal">
            <div className="portal-image">
              <img key={i} className="fade" src={images[i]} alt="" />
            </div>
          </div>
          <div className="portal-orbit">TWT<br />2026</div>
        </div>
      </div>
    </header>
  );
}