import { Code2, Store, Wrench } from 'lucide-react';
import { skillGroups } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';

const icons = { code: Code2, store: Store, wrench: Wrench };

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow="Skills" title="Tools and technologies I work with." />
        <div className="skills__grid">
          {skillGroups.map((g) => {
            const Icon = icons[g.icon];
            return (
              <article className="card skill reveal" key={g.title}>
                <div className="skill__icon">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3>{g.title}</h3>
                <ul className="badges">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
