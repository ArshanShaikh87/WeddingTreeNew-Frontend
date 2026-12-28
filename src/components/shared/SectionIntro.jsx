// Shared "intro" block: index label + heading + free-form content below.
// Used by Home (.atlas-intro) and Portfolio (.intro) — same skeleton, page owns the wrapper class.
export default function SectionIntro({ id, className = 'atlas-intro', index, title, children }) {
  return (
    <section className={className} id={id}>
      <div className="container intro-grid reveal">
        <div className="intro-index">{index}</div>
        <div className="intro-content">
          {title && <h2>{title}</h2>}
          {children}
        </div>
      </div>
    </section>
  );
}
