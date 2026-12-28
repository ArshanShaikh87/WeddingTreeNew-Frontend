// Shared centred brand statement block.
export default function Statement({ id, eyebrow, title, text }) {
  return (
    <section className="statement" id={id}>
      <div className="container statement-inner reveal">
        <div className="eyebrow mono" style={{ justifyContent: 'center' }}>{eyebrow}</div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
