import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SITE_IMAGES } from "../config/images";

const SERVICES = [
  {
    id: "manned",
    title: "Manned Guarding",
    description: "Trained, licensed, and customer-friendly officers for homes, offices, retail, and industrial sites.",
    image: SITE_IMAGES.serviceManned,
    alt: "Manned Guarding Placeholder",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    id: "patrols",
    title: "Mobile Patrols",
    description: "Fast, visible patrols and alarm response across multiple locations.",
    image: SITE_IMAGES.servicePatrol,
    alt: "Mobile Patrols Placeholder",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    id: "executive",
    title: "Executive Protection",
    description: "Discreet, professional protection for executives and high-profile individuals.",
    image: SITE_IMAGES.serviceExecutive,
    alt: "Executive Protection Placeholder",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: "technical",
    title: "Technical Security",
    description: "CCTV, access control, and smart security systems that work day and night.",
    image: SITE_IMAGES.serviceTechnical,
    alt: "Technical Security CCTV Placeholder",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
  },
  {
    id: "procurement",
    title: "Security Equipment Procurement",
    description: "CCTV cameras, access control devices, safe boxes, etc.",
    image: SITE_IMAGES.serviceProcurement,
    alt: "Security Equipment Procurement Placeholder",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
];

export default function Services() {
  useEffect(() => {
    document.title = "Our Services | i-Ten Guard Services Limited";
  }, []);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-label" style={{ color: "var(--gold)" }}>
            Our Capabilities
          </span>
          <h1>Security Services</h1>
          <p>Disciplined personnel, rapid response, and smart technology tailored to protect what matters most.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {SERVICES.map((service) => (
            <article key={service.id} id={service.id} className="service-detail">
              <div className="service-body">
                <div className="card-icon">{service.icon}</div>
                <h2>{service.title}</h2>
                <p style={{ margin: "0.85rem 0 1.5rem", color: "var(--text-muted)" }}>
                  {service.description}
                </p>
                <Link to="/contact" className="btn btn-navy">
                  Request This Service
                </Link>
              </div>
              <div className="service-img-wrap">
                <img src={service.image} alt={service.alt} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
