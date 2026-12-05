import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SITE_IMAGES } from "../config/images";
import WhyChooseStrip from "../components/WhyChooseStrip";

export default function Home() {
  useEffect(() => {
    document.title = "i-Ten Guard Services Limited | Your Safety & Privacy, Our Responsibility";
  }, []);

  return (
    <>
      {/* Full-Screen Hero */}
      <section
        className="hero"
        style={{ backgroundImage: `url("${SITE_IMAGES.heroBg}")` }}
      >
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">Disciplined &bull; Modern &bull; Trusted</div>
            <h1>Your safety &amp; privacy, our responsibility.</h1>
            <p>
              Protecting people, property, and businesses across Nigeria with disciplined personnel, 24/7 command supervision, and modern security technology.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-gold">
                Request a Quote
              </Link>
              <Link to="/services" className="btn btn-outline-light">
                Our Services
              </Link>
            </div>
          </div>

          <div className="hero-crest-card">
            <img src={SITE_IMAGES.logo} alt="i-Ten Guard Services Limited Crest" />
            <h3>i-Ten Guard Services Ltd.</h3>
            <p>Your first line of defence, your eyes on the ground, and your partners in peace of mind.</p>
            <div className="hero-crest-badges">
              <span>24/7 Command</span>
              <span>100% Coverage</span>
              <span>Vetted Officers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar" aria-label="Key Operational Standards">
        <div className="container stats-grid">
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Command Centre Supervision</p>
          </div>
          <div className="stat-item">
            <h3>100%</h3>
            <p>Shift Coverage Guarantee</p>
          </div>
          <div className="stat-item">
            <h3>100%</h3>
            <p>Vetted &amp; Trained Officers</p>
          </div>
          <div className="stat-item">
            <h3>365 Days</h3>
            <p>Consistent Protection</p>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section">
        <div className="container">
          <span className="section-label">What We Do</span>
          <h2 className="section-title">Comprehensive Security Solutions</h2>
          <p className="section-subtitle">
            Calm under pressure and consistent every single day—tailored for homes, corporate offices, retail, and industrial sites.
          </p>

          <div className="grid-3" style={{ marginTop: "2.5rem" }}>
            <article className="card">
              <div className="card-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3>Manned Guarding</h3>
              <p>Trained, licensed, and customer-friendly officers for homes, offices, retail, and industrial sites.</p>
            </article>

            <article className="card">
              <div className="card-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13" rx="2" />
                  <path d="M16 8h4l3 3v5h-7V8z" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </div>
              <h3>Mobile Patrols</h3>
              <p>Fast, visible patrols and alarm response across multiple locations.</p>
            </article>

            <article className="card">
              <div className="card-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h3>Executive Protection</h3>
              <p>Discreet, professional protection for executives and high-profile individuals.</p>
            </article>

            <article className="card">
              <div className="card-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              <h3>Technical Security</h3>
              <p>CCTV, access control, and smart security systems that work day and night.</p>
            </article>

            <article className="card">
              <div className="card-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3>Security Equipment Procurement</h3>
              <p>CCTV cameras, access control devices, safe boxes, etc.</p>
            </article>

            <article
              className="card"
              style={{
                background: "var(--navy)",
                color: "var(--white)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <h3 style={{ color: "var(--gold)" }}>Need a Custom Plan?</h3>
              <p style={{ color: "#D2D6DC", marginBottom: "1.5rem" }}>
                Explore all our capabilities or speak with our operations team for a site assessment.
              </p>
              <Link to="/services" className="btn btn-gold">
                View All Services
              </Link>
            </article>
          </div>
        </div>
      </section>

      <WhyChooseStrip subtitle="We are not just guards at a gate. We are your first line of defence, your eyes on the ground, and your partners in peace of mind." />

      {/* Final CTA */}
      <section className="cta-band">
        <div className="container">
          <h2>Ready to Secure Your Home or Business?</h2>
          <p>
            Partner with i-Ten Guard Services Limited for disciplined, reliable, and modern protection across Nigeria.
          </p>
          <Link to="/contact" className="btn btn-gold">
            Request a Quote Today
          </Link>
        </div>
      </section>
    </>
  );
}
