import React from 'react';
import { DiagonalArrow, Globe } from '../components/Globe';
import { Footer } from '../components/Footer';

export const AboutPage: React.FC = () => {
  return (
    <div className="about-page">
      <section className="section default-header">
        <div className="container medium">
          <h1>Helping brands thrive in the digital world</h1>
        </div>
      </section>

      <section className="line-globe">
        <div className="container medium" style={{ position: 'relative' }}>
          <div className="stripe" />
          <div className="digital-ball-blue">
            <Globe />
          </div>
        </div>
      </section>

      <section className="about-image-section">
        <div className="container medium">
          <div className="row">
            <div className="col-left">
              <div className="arrow">
                <DiagonalArrow color="#1C1D20" size={14} />
              </div>
              <p>
                I help companies from all over the world with tailor-made solutions. With each
                project, I push my work to new horizons, always putting quality first.
              </p>
              <p className="muted">Always exploring...</p>
            </div>
            <div className="col-right">
              <div className="portrait-frame">
                <img src="/assets/img/portrait.jpeg" alt="Portfolio portrait" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-services">
        <div className="container medium">
          <h2>I can help you with ...</h2>
          <div className="services-grid">
            <div className="service-col">
              <h5>01</h5>
              <div className="stripe" />
              <h4>Design</h4>
              <p>
                With a solid track record in designing websites, I deliver strong and user-friendly
                digital designs. (Since 2024 only in combination with development)
              </p>
            </div>
            <div className="service-col">
              <h5>02</h5>
              <div className="stripe" />
              <h4>Development</h4>
              <p>
                I build scalable websites from scratch that fit seamlessly with design. My focus is
                on micro animations, transitions and interaction.
              </p>
            </div>
            <div className="service-col">
              <h5>03</h5>
              <div className="stripe" />
              <h4>The full package</h4>
              <p>
                A complete website from concept to implementation, that&apos;s what makes me stand
                out. My great sense for design and my development skills enable me to create
                kick-ass projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-awwwards">
        <div className="container medium">
          <div className="row">
            <div className="col-img">
              <div className="awwwards-badge">
                <h5 style={{ color: '#FFFFFF' }}>Awwwards</h5>
                <div>
                  <h3 style={{ color: '#FFFFFF' }}>Jury</h3>
                  <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: 0 }}>
                    International Jury Member &amp; Multiple Site of the Day Winner
                  </p>
                </div>
              </div>
            </div>
            <div className="col-text">
              <h5 style={{ marginBottom: '1.5em' }}>Awwwards Jury</h5>
              <h2>Proud member of the Awwwards International Jury</h2>
              <p style={{ marginTop: '1.5em' }}>
                Evaluating digital craft, interaction design, and creative front-end engineering
                alongside leading designers and studios worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
