import { useEffect, useRef } from 'react';

/**
 * Custom cursor: a small gold dot with a trailing ring.
 * Shows contextual labels ("View", "Book") on hover over data-cursor elements.
 * Disabled on touch devices.
 */
export default function useCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    // Don't run on touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let rafId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    };

    const lerp = (a, b, t) => a + (b - a) * t;

    const animate = () => {
      ringX = lerp(ringX, mouseX, 0.1);
      ringY = lerp(ringY, mouseY, 0.1);
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      rafId = requestAnimationFrame(animate);
    };

    const onEnter = (e) => {
      if (!(e.target instanceof Element)) return;
      const target = e.target.closest('[data-cursor]');
      if (!target) return;
      const cursorType = target.dataset.cursor;
      ring.classList.add('cursor-ring--expand');
      if (label && cursorType && cursorType !== 'true' && !target.matches('.btn')) {
        label.textContent = cursorType;
        label.classList.add('cursor-label--visible');
      }
    };

    const onLeave = () => {
      ring.classList.remove('cursor-ring--expand');
      if (label) {
        label.textContent = '';
        label.classList.remove('cursor-label--visible');
      }
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseenter', onEnter, true);
    document.addEventListener('mouseleave', onLeave, true);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseenter', onEnter, true);
      document.removeEventListener('mouseleave', onLeave, true);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return { dotRef, ringRef, labelRef };
}
