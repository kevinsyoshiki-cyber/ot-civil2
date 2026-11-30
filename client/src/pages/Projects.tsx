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
    tags: ["Grading & Drainage", "Stormwater", "Plan Check"],
    problem: "A new hillside home was stuck in plan check with 15 drainage comments.",
    work: [
      "Took over as drainage engineer of record",
      "C.3.i stormwater compliance and pervious paver design",
      "Revised calculations and answered all 15 comments",
    ],
    result: "Approved on the first resubmittal. Construction nearing completion.",
  },
  {
    id: "los-altos",
    title: "SB9 Lot Split",
    city: "Los Altos",
    tags: ["SB9 Lot Splits", "Grading & Drainage"],
    problem: "One new parcel's rear yard sat below its frontage and drained onto the other parcel.",
    work: [
      "Grading and drainage plan for both parcels",
      "Pumped drainage to the parcel's own frontage",
      "Separate utilities for each parcel",
    ],
    result: "No drainage easement needed. Submitted to the city.",
  },
  {
    id: "oakland",
    title: "Side Yard Flooding",
    city: "Oakland",
    tags: ["Drainage Problems", "Stormwater"],
    problem: "Water ponded against a side yard fence with no way to drain to the street by gravity.",
    work: [
      "Site assessment and six drainage options compared",
      "Sump with battery-backup pump and alarm",
      "Approach reviewed with city staff before design",
    ],
    result: "City confirmed the pumped system. Permit calculations prepared.",
  },
  {
    id: "san-francisco",
    title: "PG&E Service Upgrades",
    city: "San Francisco",
    tags: ["Utilities & PG&E", "Two projects"],
    problem: "Two homeowners needed civil exhibits before PG&E would approve their service upgrades.",
    work: [
      "Civil and elevation exhibits",
      "Conduit routing and Greenbook clearances",
      "Revisions from PG&E review",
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
              Recent jobs: the problem, what we did, and the result.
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
