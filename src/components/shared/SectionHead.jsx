// Shared section heading: eyebrow label + big title + optional description node.
// Replaces the duplicated `Head` helpers and `*.head` blocks across pages.
export default function SectionHead({ label, title, text, children, className = '' }) {
  return (
    <div className={`${className} head reveal`}>
      <div>
        <div className="eyebrow mono">{label}</div>
        <h2>{title}</h2>
      </div>
      {children || (text ? <p>{text}</p> : null)}
    </div>
  );
}
