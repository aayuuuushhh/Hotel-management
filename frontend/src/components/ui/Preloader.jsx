import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Preloader.css';

/**
 * Preloader:
 * 1. SVG monogram draws itself (stroke-dashoffset animation)
 * 2. Screen splits like curtains, revealing the site behind
 */
export default function Preloader({ onComplete }) {
  const preloaderRef = useRef(null);

  // After the CSS animation completes, call onComplete
  useEffect(() => {
    const timer = setTimeout(onComplete, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="preloader"
      ref={preloaderRef}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Left curtain */}
      <div className="preloader__curtain preloader__curtain--left" />
      {/* Right curtain */}
      <div className="preloader__curtain preloader__curtain--right" />

      {/* Monogram center */}
      <div className="preloader__monogram">
        <svg
          width="90"
          height="90"
          viewBox="0 0 90 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle
            className="preloader__circle"
            cx="45"
            cy="45"
            r="42"
            stroke="#C8A96A"
            strokeWidth="1"
          />
          <text
            className="preloader__letter"
            x="45"
            y="58"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="38"
            fontWeight="300"
            fill="#C8A96A"
            textAnchor="middle"
            letterSpacing="2"
          >
            A
          </text>
        </svg>
        <p className="preloader__name">Aurelian Grand</p>
      </div>
    </motion.div>
  );
}
