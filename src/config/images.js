/**
 * CENTRALIZED IMAGE CONFIGURATION
 * ---------------------------------------------------------
 * Replace the placeholder paths below with your approved
 * company photos (e.g., "/assets/images/hero-guards.jpg").
 */

function createPlaceholderSvg(label, bgHex, accentHex) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgHex}"/>
          <stop offset="100%" stop-color="#0A1120"/>
        </linearGradient>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="${accentHex}" stroke-opacity="0.12" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="1200" height="800" fill="url(#g)"/>
      <rect width="1200" height="800" fill="url(#grid)"/>
      <rect x="40" y="40" width="1120" height="720" fill="none" stroke="${accentHex}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="10 8"/>
      <text x="600" y="385" text-anchor="middle" fill="${accentHex}" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" letter-spacing="3">${label}</text>
      <text x="600" y="430" text-anchor="middle" fill="#E6E2D8" fill-opacity="0.7" font-family="system-ui, -apple-system, sans-serif" font-size="16">Swap this path in src/config/images.js</text>
    </svg>
  `.trim();
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

export const SITE_IMAGES = {
  logo: "/assets/logo.jpg",
  heroBg: createPlaceholderSvg("HERO PLACEHOLDER — Professional Security Guards on Duty", "#0F1B33", "#C9A24B"),
  aboutTeam: createPlaceholderSvg("ABOUT PLACEHOLDER — Disciplined i-Ten Security Team", "#4F5D2F", "#C9A24B"),
  serviceManned: createPlaceholderSvg("SERVICE PLACEHOLDER — Manned Guarding Officers", "#1B2A4A", "#C9A24B"),
  servicePatrol: createPlaceholderSvg("SERVICE PLACEHOLDER — Mobile Patrol Vehicle", "#2E381B", "#C9A24B"),
  serviceExecutive: createPlaceholderSvg("SERVICE PLACEHOLDER — Executive Protection Detail", "#0F1B33", "#C9A24B"),
  serviceTechnical: createPlaceholderSvg("SERVICE PLACEHOLDER — CCTV & Access Control", "#1B2A4A", "#C9A24B"),
  serviceProcurement: createPlaceholderSvg("SERVICE PLACEHOLDER — Security Equipment & Safes", "#2E381B", "#C9A24B"),
};
