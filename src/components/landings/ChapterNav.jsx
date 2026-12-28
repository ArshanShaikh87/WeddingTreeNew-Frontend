import { useEffect, useState } from 'react';

// Fixed side rail that highlights the section currently in view.
// `labels` = true renders dot + label (Home). Default renders dots only (About / Services / Portfolio).
export default function ChapterNav({ items, labels = false }) {
  const [active, setActive] = useState(items[0]?.[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting && setActive(e.target.id));
    }, { rootMargin: labels ? '-30% 0px -50% 0px' : '-45% 0px -45% 0px' });

    items.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items, labels]);

  return (
    <aside className="chapter-nav" aria-label="Page sections">
      {items.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-label={label || id} className={active === id ? 'active' : ''}>
          {labels && <><span></span><span>{label}</span></>}
        </a>
      ))}
    </aside>
  );
}
