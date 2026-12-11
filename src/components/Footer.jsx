import { Linkedin } from 'lucide-react';
import { navLinks, profile } from '../data/profile.js';

export default function Footer() {
  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <strong>{profile.name}</strong>
          <p>{profile.title}</p>
        </div>
        <nav aria-label="Footer">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)}>
              {l.label}
            </a>
          ))}
        </nav>
        <a
          className="btn btn--icon"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (opens in a new tab)"
        >
          <Linkedin size={18} aria-hidden="true" />
        </a>
      </div>
      <p className="footer__copy">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
