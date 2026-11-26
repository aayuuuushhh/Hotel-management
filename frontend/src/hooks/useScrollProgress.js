import { useEffect, useRef } from 'react';

/**
 * Track scroll progress (0–1) and update a CSS transform on a target element.
 * Also updates a CSS variable --scroll-progress on :root.
 */
export default function useScrollProgress() {
  const progressRef = useRef(null);

  useEffect(() => {
    const el = progressRef.current;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      if (el) el.style.transform = `scaleX(${progress})`;
      document.documentElement.style.setProperty('--scroll-progress', progress);
    };

    window.addEventListener('scroll', update, { passive: true });
    update();

    return () => window.removeEventListener('scroll', update);
  }, []);

  return progressRef;
}
