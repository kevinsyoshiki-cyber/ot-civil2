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
    title: "Grading & Drainage Plans",
    desc: "Your city asked for a grading and drainage plan. I prepare a stamped plan that shows where water goes, how the site is shaped, and how it meets local code, so plan check can sign off.",
    items: [
      "Grading plans with spot elevations, slopes, and cut/fill quantities",
      "Roof downspout, area drain, and site drainage routing",
      "Swales, catch basins, dissipators, and sump pump systems",
      "Hillside lots, pools, retaining walls, and basement conversions",
      "Grading permit packages: plan, engineer's cost estimate, statement of responsible charge",
      "Grading inspections and permit sign-off",
    ],
    recent: "Hillside home drainage in Burlingame (approved on first resubmittal), pool grading in Oakland, basement-to-JADU conversion in Belmont, foundation repair drainage in Mountain View.",
  },
  {
    id: "utility",
    num: "02",
    title: "Utility Plans & PG&E Service Upgrades",
    desc: "PG&E needs civil exhibits before it will approve a new or upgraded electrical service. I prepare them, answer PG&E's review comments, and coordinate the water, sewer, and storm connections your project needs.",
    items: [
      "PG&E service upgrade exhibits (200A to 400A and up)",
      "Underground conduit routing, trenching details, and termination cabinet placement",
      "PG&E Greenbook clearances and revisions from PG&E review",
      "Sewer lateral, water service, and storm drain connections",
      "Coordination with water districts and city engineering",
    ],
    recent: "400A service upgrade in San Francisco, panel upgrade in San Francisco, new home utility coordination in Vallejo.",
  },
  {
    id: "sb9",
    num: "03",
    title: "SB9 Lot Splits",
    desc: "Splitting a lot under SB9 means each new parcel needs its own grading, drainage, and utilities. I prepare the civil plans and answer the city's comments so your split gets approved.",
    items: [
      "Preliminary grading and drainage plans for each parcel",
      "Utility layout and separate service connections",
      "Bioretention and stormwater facility placement",
      "Cut/fill and spot elevation updates for city resubmittals",
      "Coordination with your architect and surveyor",
    ],
    recent: "SB9 lot split in Los Altos.",
  },
  {
    id: "stormwater",
    num: "04",
    title: "Erosion Control & Stormwater Plans",
    desc: "Most Bay Area cities require stormwater treatment and erosion control on new and remodeled homes. I'm a certified QSD/QSP and prepare the plans and calculations cities ask for.",
    items: [
      "Erosion and sediment control plans",
      "Stormwater control plans (SWCP) and C.3 compliance",
      "C.3.i small project determinations and DMA exhibits",
      "Pervious pavers, bioretention, and vegetated swale design",
      "Hydrology studies and Rational Method peak flow calculations",
    ],
    recent: "C.3.i compliance and DMA exhibit in Burlingame, stormwater control plan in Vallejo, hydrology study in Fremont showing no detention needed.",
  },
  {
    id: "adu",
    num: "05",
    title: "ADU & JADU Civil Plans",
    desc: "Civil plans for detached ADUs, garage conversions, and JADUs: grading, drainage, utilities, and stormwater in one permit-ready set.",
    items: [
      "Site grading and drainage for the new unit",
      "Sewer, water, and storm connections",
      "Erosion control and stormwater compliance",
      "Coordination with your architect and the city",
    ],
    recent: "Basement-to-JADU conversion in Belmont, completed as a rush job.",
  },
  {
    id: "new-homes",
    num: "06",
    title: "New Homes & Additions",
    desc: "A complete civil plan set for a new single-family home or a major addition, from grading through utilities.",
    items: [
      "Full civil plan set: grading, drainage, utilities, erosion control",
      "Stormwater control plan and DMA exhibit",
      "City standard details and general notes",
      "Infill lots and hillside sites",
    ],
    recent: "New single-family home in Vallejo, infill home on a large lot in Fremont, event venue in Los Banos.",
  },
  {
    id: "plan-check",
    num: "07",
    title: "Plan Check Corrections",
    desc: "Got a comment letter from the city on drainage, grading, or stormwater? I review the comments, revise the plans, and write the response letter.",
    items: [
      "Review of city and county plan check comments",
      "Revised plans and calculations",
      "Written comment-by-comment responses",
      "Calls with the plan checker when needed",
    ],
    recent: "Resolved 15 drainage comments in Burlingame, approved on first resubmittal.",
  },
  {
    id: "feasibility",
    num: "08",
    title: "Site Feasibility & Drainage Problems",
    desc: "Before you buy or design, or when water is already causing trouble, I visit the site and tell you what it will take.",
    items: [
      "Hillside and creek-adjacent site feasibility",
      "Creek setback and buffer review",
      "Ponding, flooding, and sump pump assessments",
      "Recommendations you can take to a contractor",
    ],
    recent: "Site drainage and sump pump assessment in Oakland.",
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
              Stamped, permit-ready civil plans for Bay Area homes: grading, drainage, PG&E upgrades, lot splits, stormwater, and ADUs. Rush turnaround available.
            </p>
          </div>
        </div>
      </section>

      {/* ── SERVICES LIST ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="divide-y" style={{ borderColor: "oklch(0.92 0.005 60)" }}>
            {services.map((svc) => (
              <div key={svc.id} id={svc.id} className="py-12 lg:py-16" style={{ scrollMarginTop: "80px" }}>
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
                    <p className="text-base leading-relaxed mb-6" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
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
                    {svc.recent && (
                      <p className="text-sm mt-6 pt-5" style={{ color: MUTED, fontFamily: "'DM Sans', sans-serif", borderTop: "1px solid oklch(0.92 0.005 60)" }}>
                        <span className="font-semibold" style={{ color: CHARCOAL }}>Recent work: </span>{svc.recent}
                      </p>
                    )}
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
                alt="Freshly graded residential lot with survey stakes"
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
