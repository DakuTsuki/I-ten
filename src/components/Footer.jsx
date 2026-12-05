import { Link } from "react-router-dom";
import { SITE_IMAGES } from "../config/images";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand" style={{ marginBottom: "1rem" }}>
              <img
                src={SITE_IMAGES.logo}
                alt="i-Ten Guard Services Limited Logo"
                className="brand-logo"
              />
              <div className="brand-text">
                <span className="brand-name">i-Ten Guard Services Ltd.</span>
                <span className="brand-tag">Your safety &amp; privacy, our responsibility.</span>
              </div>
            </Link>
            <p style={{ fontSize: "0.9rem" }}>
              Modern, disciplined security solutions protecting people, property, and businesses across Nigeria.
            </p>
            <div className="social-links">
              <a href="https://facebook.com/placeholder" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://instagram.com/placeholder" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="https://x.com/placeholder" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="X (Twitter)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://linkedin.com/company/placeholder" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="https://wa.me/2340000000000" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/contact">Request a Quote</Link></li>
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul className="footer-links">
              <li><Link to="/services#manned">Manned Guarding</Link></li>
              <li><Link to="/services#patrols">Mobile Patrols</Link></li>
              <li><Link to="/services#executive">Executive Protection</Link></li>
              <li><Link to="/services#technical">Technical Security</Link></li>
              <li><Link to="/services#procurement">Equipment Procurement</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact Us</h4>
            <ul className="footer-links">
              <li>[Placeholder Address, Lagos / Abuja, Nigeria]</li>
              <li>Phone: +234 000 000 0000</li>
              <li>Email: info@itenguardservices.com</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 i-Ten Guard Services Limited. All rights reserved.</span>
          <span>Your safety &amp; privacy, our responsibility.</span>
        </div>
      </div>
    </footer>
  );
}
