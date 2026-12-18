import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  theme?: 'light' | 'dark';
}

export const SOCIAL_LINKS = [
  { label: 'Portfolio', href: '' },
  { label: 'Instagram', href: '' },
  { label: 'Github', href: 'https://github.com/chandon2025' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chandon-kumer-1a6444341' },
];

export const Navbar: React.FC<NavbarProps> = ({ theme = 'dark' }) => {
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [creditExpanded, setCreditExpanded] = useState(false);

  useEffect(() => {
    setNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isRouteActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header className={`nav-bar${theme === 'dark' ? ' theme-dark' : ''}`}>
        <div className="credits-top">
          <div className={`btn btn-link btn-left-top${creditExpanded ? ' active' : ''}`}>
            <button
              type="button"
              className="btn-click"
              aria-label={creditExpanded ? 'Show developer credit' : 'Show full developer name'}
              aria-expanded={creditExpanded}
              onClick={() => setCreditExpanded((expanded) => !expanded)}
            >
              <div className="btn-text">
                <div className="btn-text-inner">
                  <div className="credit">
                    <span>©</span>
                  </div>
                  <div className="cbd">
                    {creditExpanded ? (
                      <span>Chandon Kumar</span>
                    ) : (
                      <>
                        <span className="code-by">Developed by</span>
                        <span className="chandon">Chandon</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>

        <ul className="links-wrap">
          <li>
            <MagneticButton variant="link" to="/work" active={isRouteActive('/work')}>
              Work
            </MagneticButton>
          </li>
          <li>
            <MagneticButton variant="link" to="/about" active={isRouteActive('/about')}>
              About
            </MagneticButton>
          </li>
          <li>
            <MagneticButton variant="link" to="/contact" active={isRouteActive('/contact')}>
              Contact
            </MagneticButton>
          </li>
          <li>
            <MagneticButton variant="link" onClick={() => setNavOpen(true)}>
              Menu
            </MagneticButton>
          </li>
        </ul>
      </header>

      {/* Floating Scroll Hamburger */}
      <div
        className={`btn-hamburger${scrolled || navOpen ? ' visible' : ''}${
          navOpen ? ' active' : ''
        }`}
      >
        <MagneticButton
          variant="round"
          strength={35}
          textStrength={18}
          onClick={() => setNavOpen((prev) => !prev)}
          ariaLabel={navOpen ? 'Close menu' : 'Open menu'}
        >
          <div className="btn-bars" />
        </MagneticButton>
      </div>

      {/* Backdrop */}
      <div
        className={`fixed-nav-back${navOpen ? ' active' : ''}`}
        onClick={() => setNavOpen(false)}
      />

      {/* Slide-in Drawer */}
      <nav className={`fixed-nav theme-dark${navOpen ? ' active' : ''}`} aria-label="Main navigation">
        <div className="fixed-nav-rounded-div">
          <div className="rounded-div-wrap">
            <div className="rounded-div" />
          </div>
        </div>

        <div className="fixed-nav-inner">
          <div className="nav-row">
            <h5>Navigation</h5>
            <div className="stripe" />
            <ul>
              <li>
                <MagneticButton
                  variant="link"
                  to="/"
                  active={isRouteActive('/')}
                  onClick={() => setNavOpen(false)}
                >
                  Home
                </MagneticButton>
              </li>
              <li>
                <MagneticButton
                  variant="link"
                  to="/work"
                  active={isRouteActive('/work')}
                  onClick={() => setNavOpen(false)}
                >
                  Work
                </MagneticButton>
              </li>
              <li>
                <MagneticButton
                  variant="link"
                  to="/about"
                  active={isRouteActive('/about')}
                  onClick={() => setNavOpen(false)}
                >
                  About
                </MagneticButton>
              </li>
              <li>
                <MagneticButton
                  variant="link"
                  to="/contact"
                  active={isRouteActive('/contact')}
                  onClick={() => setNavOpen(false)}
                >
                  Contact
                </MagneticButton>
              </li>
            </ul>
          </div>

          <div className="nav-row">
            <h5>Socials</h5>
            <div className="social-links">
              <ul>
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.label}>
                    <MagneticButton variant="link" external href={s.href}>
                      {s.label}
                    </MagneticButton>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
