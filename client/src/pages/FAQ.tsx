/**
 * FAQ — OT Civil Engineering
 * Questions clients ask on intro calls. Also feeds FAQPage structured data.
 */
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const TERRA = "oklch(0.55 0.13 40)";
const CHARCOAL = "oklch(0.18 0.01 50)";
const BODY = "oklch(0.38 0.01 50)";

export const faqs = [
  {
    q: "Why does my city or county want a grading and drainage plan?",
    a: "Most Bay Area cities and counties require one when a project changes how water moves across a lot: a new home, an ADU, an addition, retaining walls, or significant new paving. The plan shows that runoff is directed away from buildings and neighbors and meets local code. It's usually required before the building permit is issued.",
  },
  {
    q: "Do I need a survey first?",
    a: "For most grading and drainage plans, yes. We need a topographic survey showing existing elevations, property lines, and features. If you don't have one, we can refer you to a surveyor. Some small projects can be done from field measurements; we'll tell you which applies after reviewing your project.",
  },
  {
    q: "How long does it take?",
    a: "Most plans are completed in 1 to 3 weeks once we have the survey and architectural plans. Rush turnaround is available for many projects when you're up against a deadline.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on the scope: lot size, slope, what the city or county is asking for, and whether stormwater calculations are needed. We provide a fixed-fee quote after reviewing your project, and the initial consultation is free.",
  },
  {
    q: "Do I need a stormwater control plan?",
    a: "Under the Bay Area's regional stormwater permit (often called C.3), projects that create or replace roughly 2,500 square feet or more of impervious surface typically need stormwater measures, such as directing roof runoff to landscaping, pervious pavers, or bioretention. Requirements vary by city, county, and project size. We determine what applies and prepare the plan and calculations.",
  },
  {
    q: "What do PG&E and other utility companies need for a service upgrade?",
    a: "For many service upgrades, especially when the service is moved or goes underground, utility companies like PG&E require civil exhibits showing the conduit route, equipment locations, and clearances that meet their standards, such as PG&E's Greenbook. We prepare the exhibits and handle revisions from the utility's review.",
  },
  {
    q: "What civil work does an SB9 lot split need?",
    a: "Each new parcel generally needs its own drainage, utility connections, and grading that works with the parcel next to it. Cities and counties typically ask for preliminary grading and drainage plans and a utility layout as part of the application. We prepare those and respond to city or county comments.",
  },
  {
    q: "The city or county sent my plans back with comments. Can you help?",
    a: "Yes. Send us the comment letter and your current plans. We'll review the comments, revise the drawings and calculations, and write a comment-by-comment response for resubmittal.",
  },
  {
    q: "Do you work with my architect or contractor?",
    a: "Yes. We coordinate directly with architects, designers, contractors, surveyors, and geotechnical engineers so the civil plans fit the rest of the permit set.",
  },
  {
    q: "What areas do you serve?",
    a: "The entire Bay Area, including San Francisco, the Peninsula, the South Bay, the East Bay, and the North Bay.",
  },
];

export default function FAQ() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ── PAGE HEADER ── */}
      <section className="pt-32 pb-16" style={{ borderBottom: "1px solid oklch(0.9 0.005 60)" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-5">Questions</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <h1
              className="text-4xl lg:text-6xl font-semibold leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL, letterSpacing: "-0.02em" }}
            >
              Frequently Asked Questions
            </h1>
            <p className="text-base leading-relaxed lg:pb-2" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
              Answers to what homeowners ask most about civil plans, permits, and timelines.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ LIST ── */}
      <section className="py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              className="group py-6"
              style={{ borderBottom: "1px solid oklch(0.9 0.005 60)" }}
              open={i < 3}
            >
              <summary
                className="flex items-start justify-between gap-6 cursor-pointer list-none text-lg font-semibold"
                style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL }}
              >
                {f.q}
                <span className="shrink-0 text-2xl leading-none transition-transform group-open:rotate-45" style={{ color: TERRA }}>+</span>
              </summary>
              <p className="mt-4 text-base leading-relaxed" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
                {f.a}
              </p>
            </details>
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
            Don't see your question?
          </h2>
          <Link
            href="/contact#form"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium rounded-sm transition-opacity hover:opacity-85"
            style={{ backgroundColor: TERRA, color: "white", fontFamily: "'DM Sans', sans-serif" }}
          >
            Ask Us <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
