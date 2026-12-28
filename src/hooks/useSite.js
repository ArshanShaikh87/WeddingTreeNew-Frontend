import { useEffect, useState } from 'react';
import { client, urlFor } from '../lib/sanity';

let request;

export default function useSite() {
  const [data, setData] = useState({});

  useEffect(() => {
    if (!client) return;
    request ??= client.fetch('*[_id == "siteContent"][0]');
    request.then(d => setData(d || {})).catch(e => { request = null; console.error(e); });
  }, []);

  return {
    image: (key, fallback, width = 1200) => (data[key]?.asset ? urlFor(data[key]).width(width).url() : fallback),
    text: (key, fallback) => data[key] || fallback,
  };
}