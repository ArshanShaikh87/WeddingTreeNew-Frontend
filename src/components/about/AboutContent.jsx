const values = [
  ['Purpose first', 'Every decision starts with why the event exists and who it is for.'],
  ['Original thinking', 'Each assignment gets its own concept, not a repeated template.'],
  ['Detail on ground', 'Ideas matter only when the execution holds up on the day.'],
  ['Clear partnership', 'We keep clients informed and involved from brief to wrap.'],
];

const steps = [
  ['Discover', 'We understand your audience, goals, venue and budget.'],
  ['Design', 'We shape the concept, spatial plan and experience flow.'],
  ['Produce', 'We coordinate vendors, fabrication, technicals and timelines.'],
  ['Deliver', 'We manage the event on ground and close it out properly.'],
];

function Cards({ items }) {
  return (
    <div className="ab-grid">
      {items.map(([title, text], i) => (
        <div key={title} className="ab-card reveal">
          <span className="mono gold">0{i + 1}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export default function AboutContent() {
  return (
    <>
      <header className="ab-section ab-hero">
        <div className="container reveal">
          <div className="eyebrow mono">ABOUT THE WEDDING TREE</div>
          <h1>The people behind<br />the <span>experience.</span></h1>
          <p>A Pune-based event management and experiential production company working across entertainment, healthcare, corporate and celebrations.</p>
        </div>
      </header>

      <section className="ab-section ab-dark">
        <div className="container ab-split reveal">
          <h2>Our story</h2>
          <div>
            <p>The Wedding Tree works on the belief that no two events are the same. A walkathon, a club takeover and a wedding each need a different mindset.</p>
            <p>So we treat every assignment as its own world, and bring creative direction and on-ground execution together under one team.</p>
          </div>
        </div>
      </section>

      <section className="ab-section">
        <div className="container ab-split reveal">
          <div>
            <h2>Mission</h2>
            <p>To create experiences that bring people together with purpose.</p>
          </div>
          <div>
            <h2>Vision</h2>
            <p>To be a trusted creative production partner for brands, institutions and families.</p>
          </div>
        </div>
      </section>

      <section className="ab-section ab-dark">
        <div className="container">
          <h2 className="reveal">What we stand for</h2>
          <Cards items={values} />
        </div>
      </section>

      <section className="ab-section">
        <div className="container">
          <h2 className="reveal">How we work</h2>
          <Cards items={steps} />
        </div>
      </section>
    </>
  );
}