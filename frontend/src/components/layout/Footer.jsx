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
            <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" strokeWidth="0.75"/>
              <text
                x="24" y="30"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="22"
                fontWeight="300"
                fill="currentColor"
                textAnchor="middle"
                letterSpacing="1"
              >A</text>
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
