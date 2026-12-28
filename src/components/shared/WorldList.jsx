import { Link } from 'react-router-dom';

// Shared list of "creative worlds" rows (number / title / text / arrow).
// `href` starting with "#" scrolls in-page; a route path uses react-router Link.
export default function WorldList({ items }) {
  return (
    <>
      {items.map(({ num, title, text, href }) => {
        const body = (
          <>
            <span className="world-number">{num}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <span className="world-arrow">↗</span>
          </>
        );
        return href.startsWith('#')
          ? <a key={num} href={href} className="world-row reveal">{body}</a>
          : <Link key={num} to={href} className="world-row reveal">{body}</Link>;
      })}
    </>
  );
}
