import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experience } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading eyebrow="Experience" title="Where I've worked." />
        <div className="timeline">
          {experience.map((job) => (
            <article className="timeline__item reveal" key={job.company + job.period}>
              <span className="timeline__dot" aria-hidden="true" />
              <div className="card exp">
                <header>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="exp__company">
                      <Briefcase size={15} aria-hidden="true" /> {job.company}
                    </p>
                  </div>
                  <div className="exp__meta">
                    <span>
                      <Calendar size={14} aria-hidden="true" /> {job.period}
                    </span>
                    <span>
                      <MapPin size={14} aria-hidden="true" /> {job.location}
                    </span>
                  </div>
                </header>
                <ul className="exp__points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
