import React, { useEffect, useState } from 'react';
import { MagneticButton } from './MagneticButton';
import { DiagonalArrow } from './Globe';
import { SOCIAL_LINKS } from './Navbar';

export const useLocalTimeCET = () => {
  const formatTime = () => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: 'Europe/Amsterdam',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZoneName: 'short',
      }).format(new Date());
    } catch {
      return '04:41 PM CET';
    }
  };

  const [timeStr, setTimeStr] = useState(formatTime);

  useEffect(() => {
    const id = window.setInterval(() => setTimeStr(formatTime()), 10000);
    return () => window.clearInterval(id);
  }, []);

  return timeStr;
};

interface FooterProps {
  compact?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ compact = false }) => {
  const localTime = useLocalTimeCET();
  const [curveHeight, setCurveHeight] = useState(10);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const distFromBottom = Math.max(0, docHeight - window.scrollY);
      const ratio = Math.min(1, distFromBottom / 450);
      setCurveHeight(Math.max(0.5, ratio * 10));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (compact) {
    return (
      <footer className="footer-contact theme-dark">
        <div className="info">
          <div>
            <h5>Version</h5>
            <p>2022 © Edition</p>
          </div>
          <div>
            <h5>Local Time</h5>
            <p>{localTime}</p>
          </div>
        </div>
        <div className="socials">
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
      </footer>
    );
  }

  return (
    <div className="footer-wrap theme-dark">
      <div className="footer-rounded-div">
        <div
          className="rounded-div-wrap"
          style={{ height: `${curveHeight}vh`, transition: 'height 0.1s linear' }}
        >
          <div className="rounded-div" />
        </div>
      </div>

      <footer className="footer theme-dark">
        <div className="container medium">
          <div className="row" style={{ position: 'relative', alignItems: 'flex-end' }}>
            <div className="flex-col">
              <h2>
                <span>
                  <span className="profile-picture">
                    <img src="/assets/img/portrait.jpeg" alt="Portfolio Portrait" />
                  </span>
                  Let’s work
                </span>
                <br />
                <span>together</span>
              </h2>
            </div>
            <div className="arrow">
              <DiagonalArrow color="#FFFFFF" size={14} />
            </div>
          </div>

          <div className="get-in-touch">
            <div className="stripe" />
            <div className="btn-fixed">
              <MagneticButton variant="round" isBlue to="/contact">
                Get in touch
              </MagneticButton>
            </div>
          </div>

          <div className="btn-contact-row">
            <MagneticButton variant="normal" href="mailto:info@dennissnellenberg.com">
              chandonkumer2021@gmail.com
            </MagneticButton>
            <MagneticButton variant="normal" href="tel:+31627847430">
               +880 1568744186
            </MagneticButton>
          </div>
        </div>

        <div className="bottom-footer">
          <div className="info">
            <div>
              <h5>Version</h5>
              <p>2022 © Edition</p>
            </div>
            <div>
              <h5>Local Time</h5>
              <p>{localTime}</p>
            </div>
          </div>

          <div className="socials">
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
      </footer>
    </div>
  );
};
