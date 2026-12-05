import { useEffect } from "react";
import { SITE_IMAGES } from "../config/images";
import WhyChooseStrip from "../components/WhyChooseStrip";

export default function About() {
  useEffect(() => {
    document.title = "About Us | i-Ten Guard Services Limited";
  }, []);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-label" style={{ color: "var(--gold)" }}>
            About Us
          </span>
          <h1>Who We Are</h1>
          <p>Your first line of defence, your eyes on the ground, and your partners in peace of mind.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: "center" }}>
          <div>
            <span className="section-label">Our Story</span>
            <h2 className="section-title">i-Ten Guard Services Limited</h2>
            <p className="about-copy">
              I-Ten Guard Services Limited is a modern, cutting edge security company built on one simple promise: your safety &amp; privacy, our responsibility. We protect people, property &amp; assets, and businesses with a high sense of discipline, using state-of-the-art technology, and genuine care. From static guarding to mobile patrols, executive protection, technical security, and security equipment procurement we deliver services that is calm under pressure and consistent every single day. We are not just guards at a gate. We are your first line of defence, your eyes on the ground, and your partners in peace of mind.
            </p>
          </div>
          <div>
            <img
              src={SITE_IMAGES.aboutTeam}
              alt="i-Ten Guard Services Limited Security Team Placeholder"
              className="rounded-img"
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container grid-2">
          <div className="mission-vision-box">
            <span className="section-label">Our Mission</span>
            <h3 style={{ marginBottom: "0.75rem" }}>Allowing Clients to Live, Work &amp; Grow</h3>
            <p>To provide trusted, professional security that allows our clients to live, work, and grow without fear.</p>
          </div>
          <div className="mission-vision-box">
            <span className="section-label">Our Vision</span>
            <h3 style={{ marginBottom: "0.75rem" }}>Nigeria&apos;s Most Trusted Security Partner</h3>
            <p>To be the most trusted security partner in Nigeria, known for integrity, excellence, and people who truly care.</p>
          </div>
        </div>
      </section>

      <WhyChooseStrip />
    </>
  );
}
