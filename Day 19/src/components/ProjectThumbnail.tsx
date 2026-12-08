import React from 'react';
import { ProjectItem } from '../data/projects';

interface ProjectThumbnailProps {
  project: ProjectItem;
}

export const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({ project }) => {
  const isLight =
    project.color === '#F1F1F1' ||
    project.color === '#E0D9D1' ||
    project.color === '#D4D2CF' ||
    project.color === '#B1A994' ||
    project.color === '#E5E7E9';

  const cardBg = isLight ? '#1C1D20' : '#FFFFFF';
  const cardText = isLight ? '#FFFFFF' : '#1C1D20';
  const subtleBorder = isLight ? 'rgba(255,255,255,0.18)' : 'rgba(28,29,32,0.16)';

  return (
    <div
      className="thumbnail-box"
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: cardBg,
        color: cardText,
        borderRadius: '4px',
        padding: '8%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 24px 48px rgba(0, 0, 0, 0.16)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.62em',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          opacity: 0.65,
          borderBottom: `1px solid ${subtleBorder}`,
          paddingBottom: '0.75em',
        }}
      >
        <span>{project.mockupTag}</span>
        <span>{project.year}</span>
      </div>

      <div style={{ margin: 'auto 0' }}>
        <div
          style={{
            fontSize: '0.68em',
            opacity: 0.6,
            marginBottom: '0.45em',
          }}
        >
          {project.mockupSubtitle}
        </div>
        <div
          style={{
            fontSize: 'clamp(1.1em, 1.8vw, 1.55em)',
            lineHeight: 1.15,
            fontWeight: 500,
            letterSpacing: '-0.02em',
          }}
        >
          {project.mockupHeadline}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `1px solid ${subtleBorder}`,
          paddingTop: '0.75em',
          fontSize: '0.68em',
        }}
      >
        <span>{project.title}</span>
        <span
          style={{
            display: 'inline-block',
            width: '0.55em',
            height: '0.55em',
            borderRadius: '50%',
            backgroundColor: '#455CE9',
          }}
        />
      </div>
    </div>
  );
};
