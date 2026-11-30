/**
 * Services Page V2 — OT Civil Engineering
 * Design: Modern Editorial — clean list layout, terracotta accents, Playfair headings
 */
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const TERRA = "oklch(0.55 0.13 40)";
const CHARCOAL = "oklch(0.18 0.01 50)";
const BODY = "oklch(0.38 0.01 50)";
const MUTED = "oklch(0.55 0.01 50)";

const SITE_IMG = "/images/site.jpg";

const services = [
  {
    id: "grading",
    num: "01",
    title: "Grading & Drainage",
    desc: "Your city or county asked for a grading and drainage plan. I prepare a stamped plan that shows how the site is shaped and where the water goes, so it clears plan check.",
    items: ["Grading plans with spot elevations and cut/fill", "Downspout, area drain, and site drainage routing", "Swales, catch basins, and sump pump systems", "Hillside lots, retaining walls, and basement conversions", "Grading permit packages and inspections"],
    recent: ["Hillside home, Burlingame", "JADU, Belmont", "Foundation repair, Mountain View"],
  },
  {
    id: "utility",
    num: "02",
    title: "Utilities & Service Upgrades",
    desc: "Utility companies and districts won't approve a new or upgraded service without civil plans. I prepare them, handle their review comments, and coordinate the connections your project needs.",
    items: ["Electrical service upgrade exhibits (200A to 400A+)", "Conduit routing and termination cabinet placement", "Utility clearance checks and revisions", "Sewer lateral, water, and storm connections", "Coordination with utility companies and districts"],
    recent: ["400A upgrade, San Francisco", "Panel upgrade, San Francisco", "New home, Vallejo"],
  },
  {
    id: "sb9",
    num: "03",
    title: "SB9 Lot Splits",
    desc: "Each new parcel needs its own grading, drainage, and utilities. I prepare the civil plans and answer city and county comments until the split is approved.",
    items: ["Preliminary grading and drainage for each parcel", "Separate utility service layout", "Bioretention and stormwater placement", "Coordination with your architect and surveyor"],
    recent: ["Lot split, Los Altos"],
  },
  {
    id: "stormwater",
    num: "04",
    title: "Erosion Control & Stormwater",
    desc: "Most Bay Area cities and counties require stormwater treatment and erosion control on new and remodeled homes. I'm a certified QSD/QSP and prepare the plans and calculations they ask for.",
    items: ["Erosion and sediment control plans", "Stormwater control plans and C.3 / C.3.i compliance", "Pervious pavers, bioretention, and swales", "Hydrology studies and peak flow calculations"],
    recent: ["C.3 compliance, Burlingame", "Stormwater plan, Vallejo", "Hydrology study, Fremont"],
  },
  {
    id: "adu",
    num: "05",
    title: "ADU & JADU Civil",
    desc: "Civil plans for detached ADUs, garage conversions, and JADUs: grading, drainage, utilities, and stormwater in one permit-ready set.",
    items: ["Site grading and drainage for the new unit", "Sewer, water, and storm connections", "Erosion control and stormwater compliance", "Coordination with your architect, the city, and the county"],
    recent: ["ADU, San Jose", "Basement JADU (rush), Belmont"],
  },
  {
    id: "new-homes",
    num: "06",
    title: "New Homes & Additions",
    desc: "A complete civil plan set for a new single-family home or major addition, from grading through utilities.",
    items: ["Grading, drainage, and utility plans", "Erosion control and stormwater control plan", "City and county standard details and notes", "Infill and hillside lots"],
    recent: ["New home, Sunnyvale", "New home, Vallejo", "Infill home, Fremont", "Event venue, Los Banos"],
  },
  {
    id: "plan-check",
    num: "07",
    title: "Plan Check Corrections",
    desc: "Got a comment letter back on drainage, grading, or stormwater? I revise the plans and write the response so you can resubmit.",
    items: ["Review of city or county comments", "Revised plans and calculations", "Comment-by-comment response letter", "Calls with the plan checker when needed"],
    recent: ["15 drainage comments resolved, Burlingame (approved on first resubmittal)"],
  },
  {
    id: "feasibility",
    num: "08",
    title: "Feasibility & Drainage Problems",
    desc: "Before you buy or design, or when water is already causing trouble, I visit the site and tell you what it will take.",
    items: ["Hillside and creek-adjacent lots", "Creek setback and buffer review", "Ponding, flooding, and sump pump issues", "Recommendations you can hand to a contractor"],
    recent: ["Drainage and sump pump assessment, Oakland"],
  },
];

const clients = ["Homeowners", "Architects & Designers", "Contractors & Builders", "Electricians", "Landscape Architects", "Small Developers"];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* ── PAGE HEADER ── */}
      <section className="pt-32 pb-16" style={{ borderBottom: "1px solid oklch(0.9 0.005 60)" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-5">What We Offer</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <h1
              className="text-4xl lg:text-6xl font-semibold leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL, letterSpacing: "-0.02em" }}
            >
              Civil Engineering Services
            </h1>
            <p className="text-base leading-relaxed lg:pb-2" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
              Stamped, permit-ready civil plans for Bay Area homes. Rush turnaround available.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2 mt-10" aria-label="Jump to a service">
            {services.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                className="px-3.5 py-1.5 text-sm rounded-full border transition-opacity hover:opacity-70"
                style={{ borderColor: "oklch(0.88 0.01 40)", color: CHARCOAL, fontFamily: "'DM Sans', sans-serif" }}
              >
                {svc.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ── SERVICES LIST ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="divide-y" style={{ borderColor: "oklch(0.92 0.005 60)" }}>
            {services.map((svc) => (
              <div key={svc.id} id={svc.id} className="py-10 lg:py-12" style={{ scrollMarginTop: "80px" }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  {/* Number */}
                  <div className="lg:col-span-1">
                    <p
                      className="text-5xl font-bold leading-none"
                      style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.88 0.01 40)" }}
                    >
                      {svc.num}
                    </p>
                  </div>

                  {/* Title + desc */}
                  <div className="lg:col-span-5">
                    <h2
                      className="text-2xl lg:text-3xl font-semibold mb-4 leading-snug"
                      style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL }}
                    >
                      {svc.title}
                    </h2>
                    <p className="text-base leading-relaxed mb-4" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
                      {svc.desc}
                    </p>
                    <Link
                      href="/contact#form"
                      className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
                      style={{ color: TERRA, fontFamily: "'DM Sans', sans-serif", textDecoration: "underline", textUnderlineOffset: "4px" }}
                    >
                      Get a quote <ArrowRight size={13} />
                    </Link>
                  </div>

                  {/* Includes list */}
                  <div className="lg:col-span-6">
                    <p
                      className="text-xs font-semibold tracking-widest uppercase mb-4"
                      style={{ color: TERRA, fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Includes
                    </p>
                    <ul className="space-y-2.5">
                      {svc.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0" style={{ color: TERRA }} />
                          <span className="text-sm" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs mt-5" style={{ color: MUTED, fontFamily: "'DM Sans', sans-serif" }}>
                      <span className="font-semibold tracking-widest uppercase" style={{ color: CHARCOAL }}>Recent:</span>{" "}{svc.recent.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO WE WORK WITH — image + list ── */}
      <section className="py-16 lg:py-20" style={{ backgroundColor: "oklch(0.97 0.008 60)" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="eyebrow mb-5">Our Clients</p>
              <h2
                className="text-3xl lg:text-4xl font-semibold mb-8 leading-snug"
                style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL, letterSpacing: "-0.02em" }}
              >
                Who we work with
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {clients.map((c) => (
                  <div
                    key={c}
                    className="bg-white px-5 py-4 rounded-sm border"
                    style={{ borderColor: "oklch(0.9 0.005 60)" }}
                  >
                    <p className="text-sm font-medium" style={{ color: CHARCOAL, fontFamily: "'DM Sans', sans-serif" }}>{c}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src={SITE_IMG}
                alt="Mini excavator and utility trench on a residential site"
                className="w-full h-72 lg:h-96 object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 lg:py-24" style={{ backgroundColor: CHARCOAL }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <p className="eyebrow mb-3" style={{ color: "oklch(0.78 0.1 40)" }}>Ready to Start?</p>
              <h2
                className="text-3xl lg:text-4xl font-semibold text-white leading-snug"
                style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
              >
                Have a project in mind?
              </h2>
            </div>
            <Link
              href="/contact#form"
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium rounded-sm transition-opacity hover:opacity-85 whitespace-nowrap self-start lg:self-auto"
              style={{ backgroundColor: TERRA, color: "white", fontFamily: "'DM Sans', sans-serif" }}
            >
              Request a Quote <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
