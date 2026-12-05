export default function WhyChooseStrip({ subtitle }) {
  return (
    <section className="section section-dark">
      <div className="container">
        <span className="section-label">The i-Ten Standard</span>
        <h2 className="section-title">Why Choose I-Ten</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}

        <div className="grid-4" style={{ marginTop: "2.5rem" }}>
          <div className="why-card">
            <div className="card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3>24/7 Command Centre</h3>
            <p>Every officer is tracked, supported, and supervised in real time.</p>
          </div>

          <div className="why-card">
            <div className="card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <polyline points="17 11 19 13 23 9" />
              </svg>
            </div>
            <h3>Vetted &amp; Trained People</h3>
            <p>Every guard is thoroughly screened, trained in de-escalation, first aid, and professional conduct.</p>
          </div>

          <div className="why-card">
            <div className="card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3>Reliable Coverage</h3>
            <p>We guarantee 100% shift coverage, no gaps, no excuses.</p>
          </div>

          <div className="why-card">
            <div className="card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <h3>Accountability</h3>
            <p>Regular site audits, incident reporting, and quality checks keep our standards high.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
