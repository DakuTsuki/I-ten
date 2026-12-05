import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { SITE_IMAGES } from "../config/images";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <img
            src={SITE_IMAGES.logo}
            alt="i-Ten Guard Services Limited Logo"
            className="brand-logo"
          />
          <div className="brand-text">
            <span className="brand-name">i-Ten Guard Services</span>
            <span className="brand-tag">Safety &amp; Privacy</span>
          </div>
        </Link>

        <button
          className="hamburger"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>
            <NavLink to="/" end onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" onClick={() => setMenuOpen(false)}>
              Services
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className="nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Request a Quote
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
}
