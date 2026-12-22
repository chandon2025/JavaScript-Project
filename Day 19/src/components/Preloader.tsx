import React, { useEffect, useState } from 'react';

const GREETINGS = [
  'Hello',
  'নমস্তে',
  'Assalamualaikum',
  'Bonjour',
  'स्वागत हे',
  'Ciao',
  'Olá',
  'Hallå',
  'Guten tag',
  'Hallo',
];

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (index < GREETINGS.length - 1) {
      const delay = index === 0 ? 550 : 145;
      const t = window.setTimeout(() => setIndex((prev) => prev + 1), delay);
      return () => window.clearTimeout(t);
    }

    const leaveTimer = window.setTimeout(() => {
      setLeaving(true);
    }, 260);

    const completeTimer = window.setTimeout(() => {
      setDone(true);
      onComplete();
    }, 1150);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(completeTimer);
    };
  }, [index, onComplete]);

  if (done) return null;

  return (
    <div className="loading-container" aria-hidden="true">
      <div className={`loading-screen${leaving ? ' is-leaving' : ''}`}>
        <div className="rounded-div-wrap bottom">
          <div className="rounded-div" />
        </div>
        <div className="loading-words">
          <h2>
            <span className="dot" />
            {GREETINGS[index]}
          </h2>
        </div>
      </div>
    </div>
  );
};
