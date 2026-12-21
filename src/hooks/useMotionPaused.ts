import { useEffect, useState } from 'react';
import { A11Y_CHANGE_EVENT } from '../lib/accessibility';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function isMotionPaused() {
  if (typeof window === 'undefined') return false;
  return (
    document.documentElement.classList.contains('a11y-reduce-motion') ||
    window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

/** True when the OS prefers reduced motion or the visitor enabled "Reduce Motion" in the accessibility panel. */
export function useMotionPaused() {
  const [paused, setPaused] = useState(isMotionPaused);

  useEffect(() => {
    const sync = () => setPaused(isMotionPaused());
    const media = window.matchMedia(REDUCED_MOTION_QUERY);
    sync();
    window.addEventListener(A11Y_CHANGE_EVENT, sync);
    media.addEventListener('change', sync);
    return () => {
      window.removeEventListener(A11Y_CHANGE_EVENT, sync);
      media.removeEventListener('change', sync);
    };
  }, []);

  return paused;
}
