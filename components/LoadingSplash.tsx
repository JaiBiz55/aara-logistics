'use client';

import { useEffect, useState } from 'react';

export default function LoadingSplash() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem('aara-intro-shown') === 'true') return;
    } catch (error) {
      console.warn('AARA intro session storage could not be read.', error);
    }

    setVisible(true);
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 700 : 2200;
    const timeout = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem('aara-intro-shown', 'true');
      } catch (error) {
        console.warn('AARA intro session storage could not be updated.', error);
      }
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timeout);
  }, []);

  if (!visible) return null;

  return (
    <div className="aaraIntro" role="status" aria-label="Loading AARA Logistics">
      <img src="/aara-mark.svg" alt="" width="84" height="84" />
      <span className="aaraIntroName">AARA LOGISTICS</span>
      <span className="aaraIntroTagline">MOVING WHAT MATTERS</span>
      <span className="aaraIntroTrack" aria-hidden="true"><span /></span>
    </div>
  );
}
