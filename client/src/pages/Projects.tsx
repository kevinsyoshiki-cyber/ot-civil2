/**
 * Projects — OT Civil Engineering
 * Short case studies: problem, what we did, result.
 */
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const TERRA = "oklch(0.55 0.13 40)";
const CHARCOAL = "oklch(0.18 0.01 50)";
const BODY = "oklch(0.38 0.01 50)";
const MUTED = "oklch(0.55 0.01 50)";

const projects = [
  {
    id: "burlingame",
    title: "Hillside Home Drainage",
    city: "Burlingame",
    tags: ["Grading & Drainage", "Stormwater", "Plan Check Corrections"],
    problem:
      "A new hillside home was stuck in plan check with 15 drainage comments from the city. The owner needed a drainage engineer of record to resolve them and get the permit moving.",
    work: [
      "Took over as drainage engineer of record",
      "Prepared the C.3.i stormwater compliance determination and drainage area exhibit",
      "Designed pervious pavers with an underdrain system",
      "Ran peak flow and volume control calculations",
      "Responded to all 15 comments in writing",
    ],
    result: "Approved on the first resubmittal. Construction is nearing completion with no drainage issues.",
  },
  {
    id: "los-altos",
    title: "SB9 Lot Split Grading & Drainage",
    city: "Los Altos",
    tags: ["SB9 Lot Splits", "Grading & Drainage", "Utilities"],
    problem:
      "The city required approved grading and drainage plans before the parcel map could record. One new parcel's rear yard sat lower than its own frontage and drained across the other parcel, with no way to reach the street by gravity.",
    work: [
      "Coordinated a pumped drainage approach with the city's Engineering Division before design",
      "Grading and drainage plan covering both parcels, with tree protection per the arborist report",
      "Rear-yard collection, sump, and pump discharging to the parcel's own frontage",
      "Separate sewer and water services for each parcel",
      "Rational Method drainage calculations and C.3.i stormwater measures",
    ],
    result: "Kept each parcel's runoff on its own lot without a drainage easement. Plans submitted to the city.",
  },
  {
    id: "oakland",
    title: "Side Yard Flooding Assessment",
    city: "Oakland",
    tags: ["Feasibility & Drainage Problems", "Stormwater"],
    problem:
      "Stormwater was ponding in a side yard against the neighbor's fence during a remodel. The low point sat below the street with no surface outlet, and the area next to the basement left little room for a fix.",
    work: [
      "Site visit and review of the approved remodel plans and city topography",
      "Evaluated six options: gravity drain, dry well, on-site dispersion, easement, wall, and pumped system",
      "Recommended a sump with battery-backup pump, high-water alarm, and force main to the street",
      "Preliminary pump and pipe sizing for the city's 10-year design storm",
      "Met with city staff to review the approach before permit design",
    ],
    result: "City staff confirmed the pumped system and street discharge. Permit calculations prepared for installation.",
  },
  {
    id: "san-francisco",
    title: "PG&E Service Upgrades",
    city: "San Francisco",
    tags: ["Utilities & PG&E", "Two projects"],
    problem:
      "Two homeowners needed electrical service upgrades, including a 400A service. PG&E would not approve either without civil exhibits.",
    work: [
      "Civil and elevation exhibits for PG&E",
      "Underground conduit routing and termination cabinet placement",
      "PG&E Greenbook clearance checks",
      "Revisions in response to PG&E review comments",
    ],
    result: "Both approved by PG&E and completed.",
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ── PAGE HEADER ── */}
      <section className="pt-32 pb-16" style={{ borderBottom: "1px solid oklch(0.9 0.005 60)" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-5">Recent Work</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <h1
              className="text-4xl lg:text-6xl font-semibold leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL, letterSpacing: "-0.02em" }}
            >
              Projects
            </h1>
            <p className="text-base leading-relaxed lg:pb-2" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
              A few recent jobs: what the client needed, what we did, and how it turned out.
            </p>
          </div>
        </div>
      </section>

      {/* ── PROJECT LIST ── */}
      <section className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="p-8 rounded-sm flex flex-col"
              style={{ border: "1px solid oklch(0.9 0.005 60)", scrollMarginTop: "80px" }}
            >
              <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: TERRA, fontFamily: "'DM Sans', sans-serif" }}>
                {p.city}
              </p>
              <h2
                className="text-2xl font-semibold mb-4"
                style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL }}
              >
                {p.title}
              </h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
                {p.problem}
              </p>
              <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: MUTED, fontFamily: "'DM Sans', sans-serif" }}>
                What we did
              </p>
              <ul className="space-y-2 mb-6">
                {p.work.map((w) => (
                  <li key={w} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0" style={{ color: TERRA }} />
                    <span className="text-sm" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>{w}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5" style={{ borderTop: "1px solid oklch(0.92 0.005 60)" }}>
                <p className="text-sm" style={{ color: CHARCOAL, fontFamily: "'DM Sans', sans-serif" }}>
                  <span className="font-semibold">Result: </span>{p.result}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs rounded-full"
                      style={{ backgroundColor: "oklch(0.96 0.01 60)", color: BODY, fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 lg:py-20" style={{ backgroundColor: "oklch(0.97 0.008 60)" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <h2
            className="text-2xl lg:text-3xl font-semibold leading-relaxed mb-8"
            style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL }}
          >
            Have a similar project?
          </h2>
          <Link
            href="/contact#form"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium rounded-sm transition-opacity hover:opacity-85"
            style={{ backgroundColor: TERRA, color: "white", fontFamily: "'DM Sans', sans-serif" }}
          >
            Request a Quote <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
