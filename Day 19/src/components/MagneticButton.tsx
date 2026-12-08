import React, { useRef } from 'react';
import { Link } from 'react-router-dom';

interface MagneticButtonProps {
  variant?: 'round' | 'normal' | 'link';
  isIcon?: boolean;
  isBlue?: boolean;
  active?: boolean;
  external?: boolean;
  to?: string;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit';
  strength?: number;
  textStrength?: number;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  variant = 'normal',
  isIcon = false,
  isBlue = false,
  active = false,
  external = false,
  to,
  href,
  onClick,
  type = 'button',
  strength = variant === 'round' ? 45 : variant === 'link' ? 20 : 30,
  textStrength = variant === 'round' ? 25 : variant === 'link' ? 12 : 18,
  className = '',
  children,
  ariaLabel,
}) => {
  const btnRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (window.innerWidth <= 540) return;
    const node = btnRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    node.style.transition = 'transform 0.25s cubic-bezier(0.25, 1, 0.5, 1)';
    node.style.transform = `translate3d(${relX * strength}px, ${relY * strength}px, 0)`;

    if (textRef.current) {
      textRef.current.style.transition = 'transform 0.25s cubic-bezier(0.25, 1, 0.5, 1)';
      textRef.current.style.transform = `translate3d(${relX * textStrength}px, ${relY * textStrength}px, 0)`;
    }
  };

  const handleMouseEnter = () => {
    if (fillRef.current && !active) {
      fillRef.current.style.transition = 'none';
      fillRef.current.style.transform = 'translate3d(0, 76%, 0)';
      requestAnimationFrame(() => {
        if (!fillRef.current) return;
        fillRef.current.style.transition = 'transform 0.45s cubic-bezier(0.7, 0, 0.3, 1)';
        fillRef.current.style.transform = 'translate3d(0, 0%, 0)';
      });
    }
  };

  const handleMouseLeave = () => {
    const node = btnRef.current;
    if (node) {
      node.style.transition = 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)';
      node.style.transform = 'translate3d(0, 0, 0)';
    }
    if (textRef.current) {
      textRef.current.style.transition = 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)';
      textRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
    if (fillRef.current && !active) {
      fillRef.current.style.transition = 'transform 0.45s cubic-bezier(0.7, 0, 0.3, 1)';
      fillRef.current.style.transform = 'translate3d(0, -76%, 0)';
    }
  };

  const wrapperClass = [
    'btn',
    `btn-${variant}`,
    isIcon ? 'btn-icon' : '',
    isBlue ? 'btn-blue' : '',
    active ? 'active' : '',
    external ? 'external' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const innerContent = (
    <>
      {variant !== 'link' && <div className="btn-fill" ref={fillRef} />}
      <span className="btn-text" ref={textRef}>
        <span className="btn-text-inner">{children}</span>
      </span>
    </>
  );

  const clickClass = `btn-click${active ? ' active' : ''}`;

  return (
    <div
      className={wrapperClass}
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {to ? (
        <Link to={to} className={clickClass} onClick={onClick} aria-label={ariaLabel}>
          {innerContent}
        </Link>
      ) : href ? (
        <a
          href={href}
          className={clickClass}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {innerContent}
        </a>
      ) : (
        <button type={type} className={clickClass} onClick={onClick} aria-label={ariaLabel}>
          {innerContent}
        </button>
      )}
    </div>
  );
};
