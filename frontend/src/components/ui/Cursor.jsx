import React from 'react';
import useCursor from '../../hooks/useCursor';
import './Cursor.css';

/**
 * Custom cursor overlay.
 * Renders only on non-touch devices (CSS handles hiding).
 */
export default function Cursor() {
  const { dotRef, ringRef, labelRef } = useCursor();

  return (
    <>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <span className="cursor-label" ref={labelRef} />
      </div>
    </>
  );
}
