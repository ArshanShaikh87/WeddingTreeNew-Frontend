// Shared call-to-action block. `className="cta"` renders the gold band,
// `className="contact"` renders the dark contact band. Both share the same skeleton
// so the copy and the action (button or Link) are passed in by each page.
export default function CtaSection({ className = 'cta', topLeft, topRight, title, text, action }) {
  const top = className === 'contact' ? 'contact-top' : 'cta-top';
  const bottom = className === 'contact' ? 'contact-bottom' : 'cta-bottom';

  return (
    <section className={className} id="contact">
      <div className="container reveal">
        <div className={`${top} mono`}>
          <span>{topLeft}</span>
          <span>{topRight}</span>
        </div>
        <h2>{title}</h2>
        <div className={bottom}>
          {text && <p>{text}</p>}
          {action}
        </div>
      </div>
    </section>
  );
}
