import { ArrowRight, Linkedin, MapPin, Mail } from 'lucide-react';
import { profile } from '../data/profile.js';

const scrollTo = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" /> Available for freelance &amp; full-time work
          </p>
          <h1>{profile.heroHeadline}</h1>
          <p className="hero__sub">{profile.heroSub}</p>

          <div className="hero__id">
            <strong>{profile.name}</strong>
            <span>{profile.title}</span>
            <span className="hero__loc">
              <MapPin size={15} aria-hidden="true" /> {profile.shortLocation}
            </span>
          </div>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary" onClick={scrollTo('projects')}>
              View My Projects <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--ghost" onClick={scrollTo('contact')}>
              <Mail size={16} aria-hidden="true" /> Contact Me
            </a>
            <a
              href={profile.linkedin}
              className="btn btn--icon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mohit Yadav on LinkedIn (opens in a new tab)"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="code">
            <div className="code__bar">
              <i /> <i /> <i />
              <span>storefront.liquid</span>
            </div>
            <pre>
              <code>
                <span className="c-k">&lt;section</span> <span className="c-a">class</span>=
                <span className="c-s">"product-grid"</span>
                <span className="c-k">&gt;</span>
                {'\n  '}
                <span className="c-p">{'{% for product in collection.products %}'}</span>
                {'\n    '}
                <span className="c-k">&lt;article</span> <span className="c-a">class</span>=
                <span className="c-s">"card"</span>
                <span className="c-k">&gt;</span>
                {'\n      '}
                <span className="c-p">{'{{ product.title }}'}</span>
                {'\n    '}
                <span className="c-k">&lt;/article&gt;</span>
                {'\n  '}
                <span className="c-p">{'{% endfor %}'}</span>
                {'\n'}
                <span className="c-k">&lt;/section&gt;</span>
                {'\n\n'}
                <span className="c-m">{'/* responsive from mobile up */'}</span>
                {'\n'}
                <span className="c-a">.product-grid</span> {'{ display: grid; }'}
              </code>
            </pre>
          </div>
          <div className="chip chip--a">Shopify</div>
          <div className="chip chip--b">WordPress</div>
        </div>
      </div>
    </section>
  );
}
