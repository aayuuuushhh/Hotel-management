import React from 'react';
import { Link } from 'react-router-dom';
import siteConfig from '../../lib/siteConfig';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner container">
        {/* Top: logo + tagline + nav columns */}
        <div className="footer__top">
          <div className="footer__brand">
            <svg width="48" height="48" viewBox="0 0 40 40" aria-hidden="true">
              <path d="M7 5h24L20 17l11 9H7V5Z" fill="var(--nepal-crimson)" stroke="var(--nepal-blue)" strokeWidth="2"/>
              <path d="M12 9h11l-8 7 8 7H12V9Z" fill="var(--ivory)"/>
              <path d="M15.5 11.1a4 4 0 0 0 4.8 6.1 4.8 4.8 0 1 1-4.8-6.1Z" fill="var(--nepal-blue)"/>
              <circle cx="17" cy="21" r="2" fill="var(--nepal-blue)"/>
              <path d="M17 19.8v2.4m-1.2-1.2h2.4" stroke="var(--ivory)" strokeWidth=".7"/>
            </svg>
            <div>
              <p className="footer__hotel-name">{siteConfig.hotelName}</p>
              <p className="footer__tagline">{siteConfig.shortTagline}</p>
            </div>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <p className="footer__col-label">Navigate</p>
              <ul>
                <li><Link to="/" className="footer__link">Home</Link></li>
                <li><Link to="/rooms" className="footer__link">Rooms &amp; Suites</Link></li>
                <li><Link to="/experiences" className="footer__link">Experiences</Link></li>
                <li><Link to="/contact" className="footer__link">Contact</Link></li>
              </ul>
            </div>
            <div className="footer__col">
              <p className="footer__col-label">Address</p>
              <address className="footer__address">
                {siteConfig.address.split(', ').map((line, i) => (
                  <span key={i}>{line}<br /></span>
                ))}
              </address>
            </div>
            <div className="footer__col">
              <p className="footer__col-label">Contact</p>
              <p className="footer__contact-item">
                <a href={`tel:${siteConfig.phone}`} className="footer__link">{siteConfig.phone}</a>
              </p>
              <p className="footer__contact-item">
                <a href={`mailto:${siteConfig.email}`} className="footer__link">{siteConfig.email}</a>
              </p>
            </div>
          </div>
        </div>

        <hr className="divider footer__divider" />

        {/* Bottom: legal */}
        <div className="footer__bottom">
          <p className="footer__legal">
            &copy; {siteConfig.year} {siteConfig.hotelName}. All rights reserved.
          </p>
          <p className="footer__ornament">
            &#10022; &nbsp; &#10022; &nbsp; &#10022;
          </p>
        </div>
      </div>
    </footer>
  );
}
