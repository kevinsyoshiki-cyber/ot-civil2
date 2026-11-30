// Renders each route to static HTML so search engines and AI crawlers see real content.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const { render, faqs } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");

const SITE = "https://otcivileng.com";
const routes = {
  "/": {
    title: "OT Civil Engineering | Grading, Drainage & Utility Plans in the Bay Area",
    description: "Permit-ready grading, drainage, utility, PG&E upgrade, SB9 lot split, and stormwater plans for Bay Area homes. Licensed PE, QSD/QSP certified, fast turnaround.",
  },
  "/services": {
    title: "Services | Grading, Drainage, PG&E Upgrades, SB9, Stormwater | OT Civil Engineering",
    description: "Grading and drainage plans, PG&E service upgrade exhibits, SB9 lot splits, erosion control and stormwater plans, ADU civil plans, and plan check corrections across the Bay Area.",
  },
  "/projects": {
    title: "Projects | Grading, Drainage, Stormwater & PG&E Work | OT Civil Engineering",
    description: "Recent Bay Area civil engineering projects: hillside drainage in Burlingame, an SB9 lot split in Los Altos, a side yard flooding fix in Oakland, and PG&E service upgrades in San Francisco.",
  },
  "/faq": {
    title: "FAQ | Grading Plans, Surveys, Stormwater & PG&E Upgrades | OT Civil Engineering",
    description: "Answers to common questions about grading and drainage plans, surveys, timelines, cost, C.3 stormwater requirements, PG&E service upgrades, and SB9 lot splits.",
  },
  "/about": {
    title: "About | OT Civil Engineering",
    description: "Bay Area civil engineering practice led by a licensed Professional Engineer with 10+ years of municipal and private sector experience.",
  },
  "/contact": {
    title: "Request a Quote | OT Civil Engineering",
    description: "Tell us about your project and get a response within 2 business days. Grading, drainage, utility, and stormwater plans anywhere in the Bay Area.",
  },
};

const business = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "OT Civil Engineering",
  url: SITE,
  telephone: "+1-408-475-6303",
  email: "info@otcivileng.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "809 Cuesta Drive Suite B PMB 1037",
    addressLocality: "Mountain View",
    addressRegion: "CA",
    postalCode: "94040",
    addressCountry: "US",
  },
  areaServed: { "@type": "Place", name: "San Francisco Bay Area" },
  knowsAbout: [
    "Grading and drainage plans",
    "PG&E service upgrade exhibits",
    "SB9 lot splits",
    "Erosion control plans",
    "Stormwater control plans",
    "C.3 compliance",
    "ADU civil engineering",
    "Plan check corrections",
  ],
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const [route, meta] of Object.entries(routes)) {
  const appHtml = render(route);
  const url = SITE + (route === "/" ? "/" : route);
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="website" />`,
    route === "/" ? `<script type="application/ld+json">${JSON.stringify(business)}</script>` : "",
    route === "/faq" ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) })}</script>` : "",
  ].join("\n    ");
  const html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/<meta name="description"[^>]*>\s*/, "")
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  const out = route === "/" ? path.join(dist, "index.html") : path.join(dist, `${route.slice(1)}.html`);
  fs.writeFileSync(out, html);
  console.log(`prerendered ${route} -> ${path.relative(root, out)} (${appHtml.length} chars)`);
}
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
