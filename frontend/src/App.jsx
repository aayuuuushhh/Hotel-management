import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Cursor from './components/ui/Cursor';
import Preloader from './components/ui/Preloader';
import useSmoothScroll from './hooks/useSmoothScroll';
import useScrollProgress from './hooks/useScrollProgress';

// Lazy-loaded pages for code splitting
const Home         = lazy(() => import('./pages/Home'));
const Rooms        = lazy(() => import('./pages/Rooms'));
const RoomDetail   = lazy(() => import('./pages/RoomDetail'));
const Booking      = lazy(() => import('./pages/Booking'));
const Confirmation = lazy(() => import('./pages/Confirmation'));
const Experiences  = lazy(() => import('./pages/Experiences'));
const Contact      = lazy(() => import('./pages/Contact'));
const NotFound     = lazy(() => import('./pages/NotFound'));

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -6, transition: { duration: 0.3, ease: [0.7, 0, 1, 0.5] } },
};

function PageWrapper({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppShell() {
  useSmoothScroll();
  const progressRef = useScrollProgress();
  const location = useLocation();

  return (
    <>
      {/* Film grain */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Scroll progress bar */}
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />

      {/* Custom cursor */}
      <Cursor />

      <Header />
      <ScrollToTop />

      <main id="main-content">
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
              <Route path="/rooms" element={<PageWrapper><Rooms /></PageWrapper>} />
              <Route path="/rooms/:slug" element={<PageWrapper><RoomDetail /></PageWrapper>} />
              <Route path="/booking/:slug" element={<PageWrapper><Booking /></PageWrapper>} />
              <Route path="/confirmation/:reference" element={<PageWrapper><Confirmation /></PageWrapper>} />
              <Route path="/experiences" element={<PageWrapper><Experiences /></PageWrapper>} />
              <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
              <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <BrowserRouter>
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} key="preloader" />}
      </AnimatePresence>
      {!loading && <AppShell />}
    </BrowserRouter>
  );
}
