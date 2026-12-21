import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import siteConfig from '../../lib/siteConfig';
import './Header.css';

const NAV_LINKS = [
  { label: 'Rooms', path: '/rooms' },
  { label: 'Experiences', path: '/experiences' },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 60);
      setIsHidden(y > lastScrollY.current && y > 200);
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={[
          'header',
          isScrolled ? 'header--scrolled' : '',
          isHidden ? 'header--hidden' : '',
        ].join(' ')}
        role="banner"
      >
        <div className="header__inner">
          {/* Logo / Monogram */}
          <Link to="/" className="header__logo" aria-label={`${siteConfig.navbarName} — Home`}>
            <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
              <path d="M7 5h24L20 17l11 9H7V5Z" fill="var(--nepal-crimson)" stroke="var(--nepal-blue)" strokeWidth="2"/>
              <path d="M12 9h11l-8 7 8 7H12V9Z" fill="var(--ivory)"/>
              <path d="M15.5 11.1a4 4 0 0 0 4.8 6.1 4.8 4.8 0 1 1-4.8-6.1Z" fill="var(--nepal-blue)"/>
              <circle cx="17" cy="21" r="2" fill="var(--nepal-blue)"/>
              <path d="M17 19.8v2.4m-1.2-1.2h2.4" stroke="var(--ivory)" strokeWidth=".7"/>
            </svg>
            <span className="header__logo-name">{siteConfig.navbarName}</span>
          </Link>

          {/* Desktop nav */}
          <nav className="header__nav" aria-label="Primary navigation">
            {NAV_LINKS.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  ['header__nav-link', isActive ? 'header__nav-link--active' : ''].join(' ')
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <Link to="/rooms" className="header__cta btn btn--ghost" data-cursor="Book">
            Reserve
          </Link>

          {/* Hamburger */}
          <button
            className={['header__hamburger', menuOpen ? 'header__hamburger--open' : ''].join(' ')}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        className={['mobile-menu', menuOpen ? 'mobile-menu--open' : ''].join(' ')}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {NAV_LINKS.map(({ label, path }) => (
            <Link key={path} to={path} className="mobile-menu__link">
              {label}
            </Link>
          ))}
          <Link to="/rooms" className="mobile-menu__link mobile-menu__link--cta">
            Reserve a Room
          </Link>
        </nav>
        <div className="mobile-menu__footer">
          <span className="label">{siteConfig.phone}</span>
        </div>
      </div>
    </>
  );
}
