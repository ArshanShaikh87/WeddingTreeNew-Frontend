const worlds = [
  ['01', 'Nightlife & Seasonal Takeovers', "Club transformations, Halloween, Christmas and New Year's Eve productions."],
  ['02', 'Healthcare & Wellness Campaigns', 'Institutional activations, health awareness campaigns and community walkathons.'],
  ['03', 'Corporate & Brand Experiences', 'Conferences, launches, brand activations and annual corporate galas.'],
  ['04', 'Bespoke Wedding Experiences', 'Luxury celebrations, spatial design and curated wedding productions.'],
];

export default function Worlds() {
  return (
    <section className="worlds" id="worlds">
      <div className="container">
        <div className="worlds-header reveal">
          <div>
            <div className="eyebrow mono">03 / THE EXPERIENCE MAP</div>
            <h2>Four distinct<br />creative worlds.</h2>
          </div>
          <p>Different formats. Different audiences. A single production mindset built around the nature of each experience.</p>
        </div>
        <div className="world-list">
          {worlds.map(([num, title, text]) => (
            <a key={num} href="#featured" className="world-row reveal">
              <span className="world-number">{num}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="world-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}