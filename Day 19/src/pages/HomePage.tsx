import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HORIZONTAL_SHOWCASE_ROW_1,
  HORIZONTAL_SHOWCASE_ROW_2,
  PROJECTS,
} from '../data/projects';
import { DiagonalArrow, Globe } from '../components/Globe';
import { MagneticButton } from '../components/MagneticButton';
import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { Footer } from '../components/Footer';

export const HomePage: React.FC = () => {
  const featuredProjects = PROJECTS.slice(0, 4);
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const [modalActive, setModalActive] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [nameAnimationDirection, setNameAnimationDirection] = useState<'normal' | 'reverse'>('normal');
  const previousScrollY = useRef(0);

  const mouseTarget = useRef({ x: 0, y: 0 });
  const modalPos = useRef({ x: 0, y: 0 });
  const btnPos = useRef({ x: 0, y: 0 });
  const modalRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const spanRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setNameAnimationDirection(
        currentScrollY < previousScrollY.current ? 'reverse' : 'normal'
      );
      previousScrollY.current = currentScrollY;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const handleListMouseMove = (e: React.MouseEvent) => {
    mouseTarget.current = { x: e.clientX, y: e.clientY };
  };

  const heroParallax = Math.min(scrollY * 0.22, 180);
  const horizontalShift = Math.min(Math.max((scrollY - 1200) * 0.06, -90), 90);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="section home-header theme-dark">
        <div
          className="personal-image"
          style={{ transform: `translate3d(0, ${heroParallax}px, 0)` }}
        >
          <img src="/assets/img/portrait.jpeg" alt="Portfolio portrait" />
        </div>

        <div className="container large get-height">
          <div className="hanger">
            <p>
              <span>Located</span>
              <span>in the</span>
              <span>Bangladesh</span>
            </p>
            <svg width="300" height="121" viewBox="0 0 300 121" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0 0H240C273.137 0 300 26.8629 300 60V61C300 94.1371 273.137 121 240 121H0V0Z"
                fill="#1C1D20"
              />
            </svg>
            <div className="digital-ball">
              <Globe />
            </div>
          </div>

          <div className="row hero-row">
            <div className="hero-col-right">
              <div className="header-above-h4">
                <div className="arrow">
                  <DiagonalArrow color="#FFFFFF" size={14} />
                </div>
              </div>
              <h4>
                <span>Freelance</span>
                <span>Designer &amp; Developer</span>
              </h4>
            </div>
          </div>
        </div>

        <div className="big-name">
          <div className="name-h1">
            <div
              className="name-wrap"
              style={{ animationDirection: nameAnimationDirection }}
            >
              <h1>
                Chandon Kumar Sarker<span className="spacer">—</span>
              </h1>
              <h1 aria-hidden="true">
                Chandon Kumar Sarker<span className="spacer">—</span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Home Intro Section */}
      <section className="section home-intro">
        <div className="container medium">
          <div className="row">
            <div className="flex-col">
              <h4 className="span-lines">
                Helping brands to stand out in the digital era. Together we will set the new status
                quo. No nonsense, always on the cutting edge.
              </h4>
            </div>
            <div className="flex-col">
              <div className="text-wrap">
                <p>
                  The combination of my passion for design, code &amp; interaction positions me in a
                  unique place in the web design world.
                </p>
              </div>
              <div className="btn-wrap">
                <MagneticButton variant="round" to="/about">
                  About me
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Work List + Floating Cursor Preview */}
      <section className="section work-grid-section">
        <div className="container medium">
          <div className="sub-title-row">
            <h5>Recent Work</h5>
          </div>

          <div
            className="work-grid is-home work-grid-desktop-only"
            onMouseMove={handleListMouseMove}
            onMouseLeave={() => setModalActive(false)}
          >
            <ul className="work-items">
              {featuredProjects.map((project, idx) => (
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
                  <Link to={`/work/${project.slug}`} className="row">
                    <div className="flex-col">
                      <h4>{project.title}</h4>
                    </div>
                    <div className="flex-col" />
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

          {/* Compact Cards for <= 1000px */}
          <div className="work-tiles-home">
            {featuredProjects.slice(0, 2).map((project) => (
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

          <div className="center-grid-btn-home">
            <MagneticButton variant="normal" to="/work">
              More work<span className="count-nr">{PROJECTS.length}</span>
            </MagneticButton>
          </div>
        </div>

        {/* Floating Cursor Preview Modal */}
        <div
          ref={modalRef}
          className={`mouse-pos-list-image${modalActive ? ' active' : ''}`}
          aria-hidden="true"
        >
          <div className="mouse-pos-list-image-bounce">
            <div
              className="float-image-wrap"
              style={{ transform: `translateY(${hoveredIdx * -100}%)` }}
            >
              {featuredProjects.map((project) => (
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
          className={`mouse-pos-list-btn${modalActive ? ' active' : ''}`}
          aria-hidden="true"
        />
        <div
          ref={spanRef}
          className={`mouse-pos-list-span${modalActive ? ' active' : ''}`}
          aria-hidden="true"
        >
          View
        </div>
      </section>

      {/* Dual-Row Horizontal Parallax Showcase */}
      <section className="section horizontal-items">
        <div className="container no-padding">
          <div
            className="row row-1"
            style={{ transform: `translate3d(${-horizontalShift}px, 0, 0)` }}
          >
            {HORIZONTAL_SHOWCASE_ROW_1.map((tile) => {
              const project = PROJECTS.find((p) => p.slug === tile.slug) ?? PROJECTS[0];
              return (
                <div className="flex-col" key={tile.id}>
                  <Link
                    to={`/work/${project.slug}`}
                    className="horizontal-single-item"
                    style={{ backgroundColor: tile.bg }}
                  >
                    <ProjectThumbnail project={project} />
                  </Link>
                </div>
              );
            })}
          </div>

          <div
            className="row row-2"
            style={{ transform: `translate3d(${horizontalShift}px, 0, 0)` }}
          >
            {HORIZONTAL_SHOWCASE_ROW_2.map((tile) => {
              const project = PROJECTS.find((p) => p.slug === tile.slug) ?? PROJECTS[0];
              return (
                <div className="flex-col" key={tile.id}>
                  <Link
                    to={`/work/${project.slug}`}
                    className="horizontal-single-item"
                    style={{ backgroundColor: tile.bg }}
                  >
                    <ProjectThumbnail project={project} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
