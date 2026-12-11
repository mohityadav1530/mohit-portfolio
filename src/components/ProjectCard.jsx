import { useState } from 'react';
import { ArrowUpRight, ExternalLink, ImageOff } from 'lucide-react';

// Live screenshot of the real URL via the WordPress mShots service.
const mshot = (url) => `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=750`;

export default function ProjectCard({ project }) {
  const { name, platform, url, description, tags = [], image } = project;
  const sources = [image, mshot(url)].filter(Boolean);
  const [idx, setIdx] = useState(0);
  const failed = idx >= sources.length;

  return (
    <article className="card project">
      <a
        className="project__media"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${name} (opens in a new tab)`}
        tabIndex={-1}
      >
        {failed ? (
          <div className="project__fallback" role="img" aria-label={`${name} preview unavailable`}>
            <ImageOff size={26} aria-hidden="true" />
            <strong>{name}</strong>
            <span>Preview unavailable. Use Live Demo to view the site.</span>
          </div>
        ) : (
          <img
            src={sources[idx]}
            alt={`Screenshot of the ${name} website`}
            width="1200"
            height="750"
            loading="lazy"
            decoding="async"
            onError={() => setIdx((i) => i + 1)}
          />
        )}
        <span className={`badge badge--${platform.toLowerCase()}`}>{platform}</span>
      </a>

      <div className="project__body">
        <h3>{name}</h3>
        <p>{description}</p>
        {tags.length > 0 && (
          <ul className="badges badges--sm">
            {tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <div className="project__actions">
          <a className="btn btn--primary btn--sm" href={url} target="_blank" rel="noopener noreferrer">
            Live Demo <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a className="link-arrow" href={url} target="_blank" rel="noopener noreferrer">
            View Project <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
