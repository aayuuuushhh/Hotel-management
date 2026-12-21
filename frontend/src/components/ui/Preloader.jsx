import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import siteConfig from '../../lib/siteConfig';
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
          <circle className="preloader__circle" cx="45" cy="45" r="42" stroke="#E4B765" strokeWidth="1" />
          <path d="M29 22h42L52 43l19 17H29V22Z" fill="#B3263E" stroke="#253B65" strokeWidth="3" />
          <path d="M38 29h19L43 41l14 12H38V29Z" fill="#F8F1E5" />
          <path d="M44 31a7 7 0 0 0 8 10 9 9 0 1 1-8-10Z" fill="#253B65" />
          <circle cx="46" cy="49" r="3" fill="#253B65" />
          <path d="M46 47v4m-2-2h4" stroke="#F8F1E5" strokeWidth="1.2" />
        </svg>
        <p className="preloader__name">{siteConfig.hotelName}</p>
      </div>
    </motion.div>
  );
}
