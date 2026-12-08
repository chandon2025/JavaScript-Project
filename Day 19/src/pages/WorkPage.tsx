import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, ProjectCategory } from '../data/projects';
import { MagneticButton } from '../components/MagneticButton';
import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { Footer } from '../components/Footer';

type FilterOption = 'All' | ProjectCategory;

export const WorkPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [modalActive, setModalActive] = useState(false);

  const mouseTarget = useRef({ x: 0, y: 0 });
  const modalPos = useRef({ x: 0, y: 0 });
  const btnPos = useRef({ x: 0, y: 0 });
  const modalRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const spanRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

  const designCount = PROJECTS.filter((p) => p.categories.includes('Design')).length;
  const devCount = PROJECTS.filter((p) => p.categories.includes('Development')).length;

  useEffect(() => {
    setHoveredIdx(0);
    setModalActive(false);
  }, [filter, viewMode]);

  useEffect(() => {
    let rafId = 0;
    const animate = () => {
      modalPos.current.x += (mouseTarget.current.x - modalPos.current.x) * 0.14;
      modalPos.current.y += (mouseTarget.current.y - modalPos.current.y) * 0.14;
      btnPos.current.x += (mouseTarget.current.x - btnPos.current.x) * 0.22;
      btnPos.current.y += (mouseTarget.current.y - btnPos.current.y) * 0.22;

      if (modalRef.current) {
        modalRef.current.style.left = `${modalPos.current.x}px`;
        modalRef.current.style.top = `${modalPos.current.y}px`;
      }
      if (btnRef.current) {
        btnRef.current.style.left = `${btnPos.current.x}px`;
        btnRef.current.style.top = `${btnPos.current.y}px`;
      }
      if (spanRef.current) {
        spanRef.current.style.left = `${btnPos.current.x}px`;
        spanRef.current.style.top = `${btnPos.current.y}px`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="work-page">
      <section className="section default-header">
        <div className="container medium">
          <h1>Creating next level digital products</h1>
        </div>
      </section>

      <section className="work-filters">
        <div className="container medium">
          <div className="filters-row">
            <div className="filter-group">
              <MagneticButton
                variant="normal"
                active={filter === 'All'}
                onClick={() => setFilter('All')}
              >
                All
              </MagneticButton>
              <MagneticButton
                variant="normal"
                active={filter === 'Design'}
                onClick={() => setFilter('Design')}
              >
                Design<span className="count-nr">{designCount}</span>
              </MagneticButton>
              <MagneticButton
                variant="normal"
                active={filter === 'Development'}
                onClick={() => setFilter('Development')}
              >
                Development<span className="count-nr">{devCount}</span>
              </MagneticButton>
            </div>

            <div className="view-toggle">
              <MagneticButton
                variant="normal"
                isIcon
                active={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                ariaLabel="List view"
              >
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <rect width="16" height="1.5" fill="currentColor" />
                  <rect y="5" width="16" height="1.5" fill="currentColor" />
                  <rect y="10" width="16" height="1.5" fill="currentColor" />
                </svg>
              </MagneticButton>
              <MagneticButton
                variant="normal"
                isIcon
                active={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                ariaLabel="Grid view"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect width="5.5" height="5.5" fill="currentColor" />
                  <rect x="8.5" width="5.5" height="5.5" fill="currentColor" />
                  <rect y="8.5" width="5.5" height="5.5" fill="currentColor" />
                  <rect x="8.5" y="8.5" width="5.5" height="5.5" fill="currentColor" />
                </svg>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container medium">
          {viewMode === 'list' ? (
            <>
              <div className="work-table-head">
                <div className="row" style={{ paddingLeft: 0, paddingRight: 0 }}>
                  <div className="flex-col">
                    <h5>Client</h5>
                  </div>
                  <div className="flex-col">
                    <h5>Location</h5>
                  </div>
                  <div className="flex-col">
                    <h5>Services</h5>
                  </div>
                  <div className="flex-col">
                    <h5>Year</h5>
                  </div>
                </div>
              </div>

              <div
                className="work-grid is-home"
                onMouseMove={(e) => {
                  mouseTarget.current = { x: e.clientX, y: e.clientY };
                }}
                onMouseLeave={() => setModalActive(false)}
              >
                <ul className="work-items">
                  {filteredProjects.map((project, idx) => (
                    <li
                      key={project.id}
                      onMouseEnter={(e) => {
                        const pt = { x: e.clientX, y: e.clientY };
                        if (!modalActive) {
                          modalPos.current = { ...pt };
                          btnPos.current = { ...pt };
                        }
                        mouseTarget.current = pt;
                        setHoveredIdx(idx);
                        setModalActive(true);
                      }}
                    >
                      <div className="stripe" />
                      <Link
                        to={`/work/${project.slug}`}
                        className="row"
                        style={{ paddingLeft: 0, paddingRight: 0 }}
                      >
                        <div className="flex-col">
                          <h4>{project.title}</h4>
                        </div>
                        <div className="flex-col">
                          <p>{project.location}</p>
                        </div>
                        <div className="flex-col">
                          <p>{project.services}</p>
                        </div>
                        <div className="flex-col">
                          <p>{project.year}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <div className="stripe" />
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <div className="work-cards-grid">
              {filteredProjects.map((project) => (
                <Link to={`/work/${project.slug}`} className="single-work-tile" key={project.id}>
                  <div className="tile-image-wrap" style={{ backgroundColor: project.color }}>
                    <ProjectThumbnail project={project} />
                  </div>
                  <h4>{project.title}</h4>
                  <div className="stripe" />
                  <div className="tile-meta">
                    <p>{project.services}</p>
                    <p>{project.year}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Floating Cursor Preview Modal for List mode */}
        <div
          ref={modalRef}
          className={`mouse-pos-list-image${modalActive && viewMode === 'list' ? ' active' : ''}`}
          aria-hidden="true"
        >
          <div className="mouse-pos-list-image-bounce">
            <div
              className="float-image-wrap"
              style={{ transform: `translateY(${hoveredIdx * -100}%)` }}
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="mouse-pos-list-image-inner"
                  style={{ backgroundColor: project.color }}
                >
                  <ProjectThumbnail project={project} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div
          ref={btnRef}
          className={`mouse-pos-list-btn${modalActive && viewMode === 'list' ? ' active' : ''}`}
          aria-hidden="true"
        />
        <div
          ref={spanRef}
          className={`mouse-pos-list-span${modalActive && viewMode === 'list' ? ' active' : ''}`}
          aria-hidden="true"
        >
          View
        </div>
      </section>

      <Footer />
    </div>
  );
};
