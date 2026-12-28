import { useEffect, useState } from 'react';
import { client, urlFor } from '../lib/sanity';
import { projects, img } from '../data/projects';

const fallback = {
  featured: {
    src: img('1470229722913-7c0e2dbbafd3', 1600),
    alt: 'Nightlife event production',
    tag: 'NIGHTLIFE & ENTERTAINMENT',
    title: <>Own the<br />night.</>,
    description: 'A high-energy seasonal takeover built around music, atmosphere and a completely transformed venue.',
  },
  items: projects.map(([category, photo, alt, title, tag]) =>
    ({ id: photo, category, alt, title, tag, src: img(photo, 1200) })),
};

const query = `*[_type == "project" && defined(image.asset)]
  | order(coalesce(order, 999) asc, _createdAt desc)
  { _id, title, category, tag, image, featured, description }`;

const toCard = (p, width) => ({
  id: p._id, category: p.category, title: p.title, tag: p.tag, description: p.description,
  alt: p.image.alt || p.title,
  src: urlFor(p.image).width(width).url(),
  position: p.image.hotspot && `${p.image.hotspot.x * 100}% ${p.image.hotspot.y * 100}%`,
});

export default function useProjects() {
  const [content, setContent] = useState(fallback);

  useEffect(() => {
    if (!client) return;
    client.fetch(query)
      .then(data => {
        const top = data.find(p => p.featured);
        const rest = data.filter(p => p !== top);
        setContent({
          featured: top ? toCard(top, 1600) : fallback.featured,
          items: rest.length ? rest.map(p => toCard(p, 1200)) : fallback.items,
        });
      })
      .catch(error => console.error('Sanity fetch failed:', error));
  }, []);

  return content;
}