import { useState } from 'react';
import { Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';

// Set VITE_FORM_ENDPOINT (e.g. a Formspree URL) in .env to make the form deliver messages.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

export default function Contact() {
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!ENDPOINT) {
      setStatus({
        state: 'error',
        msg: 'The contact form is not connected yet, so nothing was sent. Please reach out via LinkedIn for now.',
      });
      return;
    }

    setStatus({ state: 'sending', msg: '' });
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error('Request failed');
      form.reset();
      setStatus({ state: 'success', msg: 'Thanks! Your message has been sent.' });
    } catch {
      setStatus({ state: 'error', msg: 'Something went wrong. Please try again or contact me on LinkedIn.' });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together."
          intro="Have a Shopify or WordPress project in mind? Send a message or connect on LinkedIn."
        />
        <div className="contact__grid">
          <div className="contact__info reveal">
            <a className="card info" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={20} aria-hidden="true" />
              <div>
                <strong>LinkedIn</strong>
                <span>linkedin.com/in/mohit-yadav-5649943a1</span>
              </div>
            </a>
            <div className="card info">
              <MapPin size={20} aria-hidden="true" />
              <div>
                <strong>Location</strong>
                <span>{profile.location}</span>
              </div>
            </div>
            {profile.email && (
              <a className="card info" href={`mailto:${profile.email}`}>
                <Mail size={20} aria-hidden="true" />
                <div>
                  <strong>Email</strong>
                  <span>{profile.email}</span>
                </div>
              </a>
            )}
          </div>

          <form className="card form reveal" onSubmit={onSubmit} noValidate={false}>
            <div className="form__row">
              <label>
                Name
                <input name="name" type="text" required autoComplete="name" />
              </label>
              <label>
                Email
                <input name="email" type="email" required autoComplete="email" />
              </label>
            </div>
            <label>
              Subject
              <input name="subject" type="text" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" required />
            </label>
            <button className="btn btn--primary" type="submit" disabled={status.state === 'sending'}>
              {status.state === 'sending' ? 'Sending…' : 'Send Message'} <Send size={16} aria-hidden="true" />
            </button>
            <p className={`form__status form__status--${status.state}`} role="status">
              {status.msg}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
