import React from 'react';

export const Globe: React.FC = () => (
  <div className="globe" aria-hidden="true">
    <div className="globe-wrap">
      <div className="circle" />
      <div className="circle" />
      <div className="circle" />
      <div className="circle-hor" />
      <div className="circle-hor-middle" />
    </div>
  </div>
);

export const DiagonalArrow: React.FC<{ color?: string; size?: number }> = ({
  color = '#FFFFFF',
  size = 14,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M1 1L13 13M13 13V3.5M13 13H3.5"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="square"
    />
  </svg>
);
