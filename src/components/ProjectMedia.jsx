import { useState } from 'react';
import { ImageOff } from 'lucide-react';

// Live screenshot of the real URL via the WordPress mShots service.
const mshot = (url) => `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=750`;

export default function ProjectMedia({ project }) {
  const { name, url, image } = project;
  const sources = [image, mshot(url)].filter(Boolean);
  const [idx, setIdx] = useState(0);

  if (idx >= sources.length) {
    return (
      <div className="media media--fallback" role="img" aria-label={`${name} preview unavailable`}>
        <ImageOff size={24} aria-hidden="true" />
        <strong>{name}</strong>
        <span>Preview unavailable. Use Live Demo to see the site.</span>
      </div>
    );
  }

  return (
    <img
      className="media"
      src={sources[idx]}
      alt={`Screenshot of the ${name} website`}
      width="1200"
      height="750"
      loading="lazy"
      decoding="async"
      onError={() => setIdx((i) => i + 1)}
    />
  );
}
