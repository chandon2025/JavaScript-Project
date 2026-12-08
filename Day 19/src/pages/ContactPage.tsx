import React, { useState } from 'react';
import { DiagonalArrow } from '../components/Globe';
import { MagneticButton } from '../components/MagneticButton';
import { Footer } from '../components/Footer';
import { SOCIAL_LINKS } from '../components/Navbar';

export const ContactPage: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    organization: '',
    services: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="contact-page theme-dark">
      <section className="contact-header">
        <div className="container medium">
          <div className="row">
            <div className="col-title">
              <h1>
                Let&apos;s start a
                <br />
                project together
              </h1>
            </div>
            <div className="col-avatar">
              <div className="avatar-circle">
                <img src="/assets/img/portrait.jpg" alt="Portfolio portrait" />
              </div>
              <DiagonalArrow color="#FFFFFF" size={14} />
            </div>
          </div>
        </div>
      </section>

      <section className="contact-body">
        <div className="container medium">
          <div className="row">
            <div className="contact-form-col">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-col">
                  <span className="form-num">01</span>
                  <div className="form-field">
                    <label htmlFor="name">What&apos;s your name?</label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="John Doe *"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-col">
                  <span className="form-num">02</span>
                  <div className="form-field">
                    <label htmlFor="email">What&apos;s your email?</label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="john@doe.com *"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-col">
                  <span className="form-num">03</span>
                  <div className="form-field">
                    <label htmlFor="organization">What&apos;s the name of your organization?</label>
                    <input
                      id="organization"
                      type="text"
                      placeholder="John &amp; Doe ®"
                      value={formState.organization}
                      onChange={(e) =>
                        setFormState({ ...formState, organization: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="form-col">
                  <span className="form-num">04</span>
                  <div className="form-field">
                    <label htmlFor="services">What services are you looking for?</label>
                    <input
                      id="services"
                      type="text"
                      placeholder="Web Design, Web Development ..."
                      value={formState.services}
                      onChange={(e) => setFormState({ ...formState, services: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-col">
                  <span className="form-num">05</span>
                  <div className="form-field">
                    <label htmlFor="message">Your message</label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      placeholder="Hello Dennis, can you help me with ... *"
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    />
                  </div>
                </div>

                <div className="submit-wrap">
                  <MagneticButton variant="round" isBlue type="submit">
                    Send it!
                  </MagneticButton>
                </div>

                {submitted && (
                  <div className="form-feedback">
                    Thank you, {formState.name}. Your message has been received and I will get back
                    to you shortly.
                  </div>
                )}
              </form>
            </div>

            <aside className="contact-sidebar-col">
              <div>
                <h5>Contact Details</h5>
                <a href="mailto:info@dennissnellenberg.com">info@dennissnellenberg.com</a>
                <a href="tel:+31627847430">+31 6 27 84 74 30</a>
              </div>

              <div>
                <h5>Business Details</h5>
                <p>Dennis Snellenberg B.V.</p>
                <p>CoC: 92411711</p>
                <p>VAT: NL866034080B01</p>
                <p>Location: The Netherlands</p>
              </div>

              <div>
                <h5>Socials</h5>
                {SOCIAL_LINKS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer compact />
    </div>
  );
};
