import { useEffect, useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Contact & Request a Quote | i-Ten Guard Services Limited";
  }, []);

  function validate() {
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.phone.trim().length < 7) nextErrors.phone = "Please enter a valid phone number.";
    if (!form.service.trim()) nextErrors.service = "Please select a service.";
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please provide a brief message (at least 10 characters).";
    }
    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    }
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-label" style={{ color: "var(--gold)" }}>
            Get In Touch
          </span>
          <h1>Contact &amp; Request a Quote</h1>
          <p>Tell us about your security needs and our operations team will respond promptly.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div className="form-card">
            <h2 style={{ marginBottom: "1.25rem" }}>Request a Quote</h2>
            {submitted && (
              <div className="success-banner">
                Thank you for contacting i-Ten Guard Services Limited. Your request has been received and our team will reach out shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  type="text"
                  className={errors.name ? "input-error" : ""}
                  placeholder="e.g. Chinedu Okafor"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <div className="error-msg">{errors.name || ""}</div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  type="email"
                  className={errors.email ? "input-error" : ""}
                  placeholder="e.g. name@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <div className="error-msg">{errors.email || ""}</div>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  type="tel"
                  className={errors.phone ? "input-error" : ""}
                  placeholder="e.g. +234 800 000 0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <div className="error-msg">{errors.phone || ""}</div>
              </div>

              <div className="form-group">
                <label htmlFor="service">Service Needed *</label>
                <select
                  id="service"
                  className={errors.service ? "input-error" : ""}
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">-- Select a Service --</option>
                  <option value="Manned Guarding">Manned Guarding</option>
                  <option value="Mobile Patrols">Mobile Patrols</option>
                  <option value="Executive Protection">Executive Protection</option>
                  <option value="Technical Security">Technical Security</option>
                  <option value="Security Equipment Procurement">Security Equipment Procurement</option>
                </select>
                <div className="error-msg">{errors.service || ""}</div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message / Site Details *</label>
                <textarea
                  id="message"
                  rows="4"
                  className={errors.message ? "input-error" : ""}
                  placeholder="Tell us about your location, number of guards, or equipment needed..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <div className="error-msg">{errors.message || ""}</div>
              </div>

              <button type="submit" className="btn btn-gold" style={{ width: "100%" }}>
                Submit Request
              </button>
            </form>
          </div>

          <div>
            <span className="section-label">Direct Contact</span>
            <h2 className="section-title">24/7 Operations &amp; Support</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
              Reach out to our team directly using the placeholder details below (ready to be updated with your official office details).
            </p>

            <div className="card" style={{ marginBottom: "1.25rem" }}>
              <h3>Office Address</h3>
              <p>[Placeholder Street Address, Victoria Island / Ikeja, Lagos, Nigeria]</p>
            </div>
            <div className="card" style={{ marginBottom: "1.25rem" }}>
              <h3>Phone</h3>
              <p>+234 000 000 0000 (24/7 Command Centre)</p>
            </div>
            <div className="card">
              <h3>Email</h3>
              <p>info@itenguardservices.com</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
