import { useMemo, useState } from 'react';
import { projects } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Projects() {
  const platforms = useMemo(() => ['All', ...new Set(projects.map((p) => p.platform))], []);
  const [filter, setFilter] = useState('All');

  const visible = filter === 'All' ? projects : projects.filter((p) => p.platform === filter);
  const count = (f) => (f === 'All' ? projects.length : projects.filter((p) => p.platform === f).length);

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Selected live projects."
          intro="Real websites I have worked on. Each opens the live site in a new tab."
        />

        <div className="filters reveal" role="group" aria-label="Filter projects by platform">
          {platforms.map((p) => (
            <button
              key={p}
              type="button"
              className={`filter ${filter === p ? 'is-active' : ''}`}
              aria-pressed={filter === p}
              onClick={() => setFilter(p)}
            >
              {p} <span>{count(p)}</span>
            </button>
          ))}
        </div>

        <div className="projects__grid" aria-live="polite">
          {visible.map((p) => (
            <ProjectCard key={p.url} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
