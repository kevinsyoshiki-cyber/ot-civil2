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
    desc: "Stamped plans that show where water goes, so your permit clears plan check.",
    items: ["Grading plans and cut/fill", "Downspout and site drainage routing", "Hillsides, pools, retaining walls", "Grading permits and inspections"],
    recent: ["Burlingame", "Oakland", "Belmont", "Mountain View"],
  },
  {
    id: "utility",
    num: "02",
    title: "Utilities & PG&E Upgrades",
    desc: "The civil exhibits PG&E requires to approve a new or upgraded service.",
    items: ["PG&E service upgrade exhibits", "Conduit routing and clearances", "Responses to PG&E review", "Sewer, water, and storm connections"],
    recent: ["San Francisco", "Vallejo"],
  },
  {
    id: "sb9",
    num: "03",
    title: "SB9 Lot Splits",
    desc: "Grading, drainage, and utility plans for each new parcel.",
    items: ["Preliminary grading and drainage", "Separate utility services", "Stormwater facility placement", "City resubmittals"],
    recent: ["Los Altos"],
  },
  {
    id: "stormwater",
    num: "04",
    title: "Erosion Control & Stormwater",
    desc: "Plans and calculations from a certified QSD/QSP.",
    items: ["Erosion and sediment control plans", "Stormwater control plans and C.3", "Pervious pavers and bioretention", "Hydrology and peak flow studies"],
    recent: ["Burlingame", "Vallejo", "Fremont"],
  },
  {
    id: "adu",
    num: "05",
    title: "ADU & JADU Civil",
    desc: "One permit-ready civil set for detached ADUs, conversions, and JADUs.",
    items: ["Grading and drainage", "Utility connections", "Stormwater compliance", "Architect and city coordination"],
    recent: ["Belmont"],
  },
  {
    id: "new-homes",
    num: "06",
    title: "New Homes & Additions",
    desc: "A full civil plan set, from grading through utilities.",
    items: ["Grading, drainage, utilities", "Erosion control", "Stormwater control plan", "Infill and hillside lots"],
    recent: ["Vallejo", "Fremont", "Los Banos"],
  },
  {
    id: "plan-check",
    num: "07",
    title: "Plan Check Corrections",
    desc: "City sent comments back? I revise the plans and write the response.",
    items: ["Comment review", "Revised plans and calcs", "Response letter", "Calls with the plan checker"],
    recent: ["Burlingame: 15 comments, approved first resubmittal"],
  },
  {
    id: "feasibility",
    num: "08",
    title: "Feasibility & Drainage Problems",
    desc: "Site visit and a straight answer on what it will take.",
    items: ["Hillside and creek-adjacent lots", "Creek setback review", "Ponding and sump pump issues", "Recommendations for your contractor"],
    recent: ["Oakland"],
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
              <div key={svc.id} id={svc.id} className="py-8 lg:py-10" style={{ scrollMarginTop: "80px" }}>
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
