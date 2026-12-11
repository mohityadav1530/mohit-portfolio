import { profile } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow="About" title="Frontend implementation, from scratch to launch." />
        <div className="about__grid">
          <div className="about__text reveal">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ul className="about__list">
              <li>Shopify frontend development</li>
              <li>WordPress website development</li>
              <li>Responsive frontend implementation</li>
              <li>Converting reference designs into functional websites</li>
            </ul>
          </div>
          <div className="about__stats reveal">
            {profile.highlights.map((h) => (
              <div className="stat" key={h.label}>
                <strong>{h.value}</strong>
                <span>{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
