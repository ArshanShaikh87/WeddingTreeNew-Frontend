export default function Contact({ onStart }) {
  return (
    <section className="contact" id="contact">
      <div className="container reveal">
        <div className="contact-top">
          <span className="mono">05 / YOUR NEXT CHAPTER</span>
          <span className="mono">PUNE — INDIA</span>
        </div>
        <h2>WHAT WILL<br />WE CREATE<br /><span style={{ color: '#fff' }}>TOGETHER?</span></h2>
        <div className="contact-bottom">
          <p>An ambitious campaign, a memorable celebration, a brand experience or something entirely different. Let's talk about it.</p>
          <button className="contact-button" onClick={onStart}>START A PROJECT ↗</button>
        </div>
      </div>
    </section>
  );
}