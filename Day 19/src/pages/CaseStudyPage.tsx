import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import { MagneticButton } from '../components/MagneticButton';
import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { Footer } from '../components/Footer';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : PROJECTS[0];
  const nextProject = PROJECTS[(Math.max(0, currentIndex) + 1) % PROJECTS.length];

  return (
    <div className="case-page">
      <section className="case-header">
        <div className="container medium">
          <h1>{project.title}</h1>

          <div className="case-details-grid">
            <div>
              <h5>Role / Services</h5>
              <div className="stripe" />
              <p>{project.role}</p>
            </div>
            <div>
              <h5>Credits</h5>
              <div className="stripe" />
              <p>{project.credits}</p>
            </div>
            <div>
              <h5>Location &amp; Year</h5>
              <div className="stripe" />
              <p>
                {project.location} © {project.year}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="case-hero-media">
        <div className="container medium" style={{ position: 'relative' }}>
          <div className="live-btn-wrap">
            <MagneticButton variant="round" isBlue href={project.liveUrl}>
              Live site
            </MagneticButton>
          </div>

          <div className="case-stage" style={{ backgroundColor: project.color }}>
            <ProjectThumbnail project={project} />
          </div>

          <div style={{ maxWidth: '42em', marginTop: '4em' }}>
            <h4 style={{ marginBottom: '1em' }}>{project.mockupHeadline}</h4>
            <p>{project.summary}</p>
          </div>

          <div
            style={{
              marginTop: '6em',
              paddingTop: '3em',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '2em',
            }}
          >
            <div>
              <h5>Next Case</h5>
              <Link to={`/work/${nextProject.slug}`}>
                <h3>{nextProject.title}</h3>
              </Link>
            </div>

            <MagneticButton variant="normal" to="/work">
              All work<span className="count-nr">{PROJECTS.length}</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
