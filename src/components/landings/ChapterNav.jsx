import { useEffect, useState } from 'react';

const chapters = [
  ['home', '01 / INTRO'], ['about', '02 / ABOUT'], ['worlds', '03 / WORLDS'],
  ['featured', '04 / WORK'], ['contact', '05 / CONTACT'],
];

export default function ChapterNav() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting && setActive(e.target.id));
    }, { rootMargin: '-30% 0px -50% 0px' });

    chapters.forEach(([id]) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="chapter-nav" aria-label="Page sections">
      {chapters.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
          <span></span><span>{label}</span>
        </a>
      ))}
    </aside>
  );
}