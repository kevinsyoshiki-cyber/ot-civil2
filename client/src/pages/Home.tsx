/**
 * Home Page V2 — OT Civil Engineering
 * Design: Modern Editorial — text-only hero, split-screen alternating sections,
 * white bg, terracotta accents, Playfair Display headings, DM Sans body
 */
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const TERRA = "oklch(0.55 0.13 40)";
const CHARCOAL = "oklch(0.18 0.01 50)";
const BODY = "oklch(0.38 0.01 50)";
const MUTED = "oklch(0.55 0.01 50)";

const HERO_IMG = "/images/hero.jpg";
const PLANS_IMG = "/images/plans.jpg";

const services = [
  { num: "01", title: "Grading & Drainage Plans", desc: "Stamped plans that show where water goes and get your permit through plan check.", anchor: "grading" },
  { num: "02", title: "Utility Plans & PG&E Upgrades", desc: "PG&E service upgrade exhibits, conduit routing, and sewer, water, and storm connections.", anchor: "utility" },
  { num: "03", title: "SB9 Lot Splits", desc: "Grading, drainage, and utility plans for each new parcel.", anchor: "sb9" },
  { num: "04", title: "Erosion Control & Stormwater", desc: "Erosion control, stormwater control plans, and C.3 compliance from a certified QSD/QSP.", anchor: "stormwater" },
  { num: "05", title: "ADU & JADU Civil Plans", desc: "Grading, drainage, and utilities for detached ADUs, conversions, and JADUs.", anchor: "adu" },
  { num: "06", title: "Plan Check Corrections", desc: "Revised plans and response letters when the city sends comments back.", anchor: "plan-check" },
];

const strengths = [
  "Licensed Professional Engineer",
  "10+ years of experience (municipal and private)",
  "Bay Area permitting experience",
  "Fast turnaround and clear communication",
];

// Real Google reviews, quoted exactly as written.
const reviews = [
  {
    quote: "Had to upgrade my electrical panel to 200 amps and needed civil plans and an elevation plan to submit to PG&E. Kevin was super helpful throughout the process and made everything quick and straightforward. He was responsive, professional, and reasonably priced. The plans were put together quickly, and the approval process went smoothly. Definitely recommend Kevin and OT Civil Engineering to anyone needing engineering plans!",
    name: "Michael N.",
    project: "PG&E service upgrade",
    city: "San Francisco",
  },
  {
    quote: "I hired OT Civil Engineering for an ADU project and was very happy with the experience. Kevin was responsive, knowledgeable, and easy to work with. He answered all my questions and delivered quality plans on time. Highly recommend.",
    name: "Bojana T.",
    project: "ADU",
    city: "San Jose",
  },
  {
    quote: "Helped with plans for my new build construction. Patient and knowledgeable dude, would recommend",
    name: "Ryan K.",
    project: "New home",
    city: "Sunnyvale",
  },
];
const GOOGLE_REVIEWS_URL = "https://g.page/r/CYY_4OiD2rrFEAE/review";
const realReviews = reviews.filter((r) => !r.quote.startsWith("["));

const steps = [
  { num: "01", title: "Send your project", desc: "Share the city's comment letter, your survey, or architect plans. The initial review is free." },
  { num: "02", title: "Get a fixed-fee quote", desc: "Scope, fee, and schedule in writing, usually within 2 business days." },
  { num: "03", title: "Receive stamped plans", desc: "Plans and calculations stamped by a licensed PE, typically in 1 to 3 weeks. Rush available." },
  { num: "04", title: "Through approval", desc: "We answer city and PG&E comments until your plans are approved." },
];

const audiences = [
  {
    title: "Homeowners",
    desc: "The city or PG&E asked for civil plans. We handle ADUs, additions, new homes, panel upgrades, and drainage problems.",
    cta: "Get a quote",
    href: "/contact#form",
  },
  {
    title: "Architects & Contractors",
    desc: "Civil sheets for your permit set: grading, drainage, utilities, stormwater, and plan check responses.",
    cta: "See our services",
    href: "/services",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* ── HERO — full-bleed image with text overlay ── */}
      <section className="relative pt-16" style={{ minHeight: "92vh" }}>
        {/* Full-bleed image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={HERO_IMG}
            alt="Bay Area residential development under construction at golden hour"
            className="w-full h-full object-cover"
            style={{ objectPosition: "center 40%" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to right, oklch(0.08 0.01 50 / 0.72) 0%, oklch(0.08 0.01 50 / 0.35) 55%, oklch(0.08 0.01 50 / 0.1) 100%)" }}
          />
        </div>

        {/* Text content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10 flex flex-col justify-center" style={{ minHeight: "92vh" }}>
          <div className="max-w-xl">
            <p className="eyebrow mb-6" style={{ color: "oklch(0.78 0.1 40)" }}>Licensed PE · QSD/QSP Certified</p>
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
            >
              Permit-Ready Civil Plans for Bay Area Homes
            </h1>
            <p className="text-lg text-white/75 mb-10 leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
              Grading, drainage, utilities, PG&E upgrades, and stormwater plans. Fast turnaround, anywhere in the Bay Area.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact#form"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium rounded-sm transition-opacity hover:opacity-85"
                style={{ backgroundColor: TERRA, color: "white", fontFamily: "'DM Sans', sans-serif" }}
              >
                Get a Quote <ArrowRight size={15} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium rounded-sm border border-white/50 text-white transition-colors hover:border-white hover:bg-white/10"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO WE HELP ── */}
      <section className="py-14 lg:py-16" style={{ borderBottom: "1px solid oklch(0.92 0.005 60)" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {audiences.map((a) => (
            <Link
              key={a.title}
              href={a.href}
              className="group block p-8 rounded-sm transition-colors"
              style={{ border: "1px solid oklch(0.9 0.005 60)" }}
            >
              <p className="eyebrow mb-3">For</p>
              <h3 className="text-2xl font-semibold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL }}>
                {a.title}
              </h3>
              <p className="text-base leading-relaxed mb-5" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
                {a.desc}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium group-hover:opacity-70" style={{ color: TERRA, fontFamily: "'DM Sans', sans-serif" }}>
                {a.cta} <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── INTRO SPLIT — image left, text right ── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative">
              <img
                src={PLANS_IMG}
                alt="Civil engineering site plans on a drafting table"
                className="w-full h-80 lg:h-[420px] object-cover rounded-sm"
              />
              {/* Floating badge */}
              <div
                className="absolute -bottom-5 -right-4 lg:-right-6 px-6 py-5 rounded-sm shadow-lg"
                style={{ backgroundColor: TERRA }}
              >
                <p className="text-3xl font-bold text-white leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>10+</p>
                <p className="text-xs text-white/80 mt-1 tracking-widest uppercase" style={{ fontFamily: "'DM Sans', sans-serif" }}>Years Experience</p>
              </div>
            </div>

            {/* Text */}
            <div className="lg:pl-4">
              <p className="eyebrow mb-4">About Us</p>
              <h2
                className="text-3xl lg:text-4xl font-semibold mb-5 leading-snug"
                style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL, letterSpacing: "-0.02em" }}
              >
                Practical civil engineering for residential projects
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
                OT Civil Engineering is a Bay Area practice led by a licensed Professional Engineer with over 10 years of municipal and private-sector experience. Having worked on the public side, we know what reviewers look for, and we design plans to get through the first time.
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
                We handle grading and drainage, PG&E service upgrades, SB9 lot splits, stormwater compliance, and ADUs, along with corrections when a city sends plans back.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
                style={{ color: TERRA, fontFamily: "'DM Sans', sans-serif", textDecoration: "underline", textUnderlineOffset: "4px" }}
              >
                Learn more about us <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES — numbered grid ── */}
      <section className="py-20 lg:py-28" style={{ backgroundColor: "oklch(0.97 0.008 60)" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-4">
            <div>
              <p className="eyebrow mb-4">What We Do</p>
              <h2
                className="text-3xl lg:text-5xl font-semibold leading-tight"
                style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL, letterSpacing: "-0.02em" }}
              >
                Our Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium self-start lg:self-auto"
              style={{ color: TERRA, fontFamily: "'DM Sans', sans-serif", textDecoration: "underline", textUnderlineOffset: "4px" }}
            >
              View all services <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((svc) => (
              <Link
                key={svc.num}
                href={`/services#${svc.anchor}`}
                className="service-card block bg-white p-8 rounded-sm border"
                style={{ borderColor: "oklch(0.9 0.005 60)" }}
              >
                <p
                  className="text-4xl font-bold mb-5 leading-none"
                  style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.88 0.01 40)" }}
                >
                  {svc.num}
                </p>
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL }}
                >
                  {svc.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED, fontFamily: "'DM Sans', sans-serif" }}>
                  {svc.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 lg:py-24" style={{ backgroundColor: CHARCOAL }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-4" style={{ color: "oklch(0.78 0.1 40)" }}>How It Works</p>
          <h2
            className="text-3xl lg:text-4xl font-semibold mb-12 text-white leading-snug"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
          >
            From comment letter to approved plans
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((st) => (
              <li key={st.num} className="pt-6" style={{ borderTop: "2px solid oklch(0.55 0.13 40)" }}>
                <p className="text-3xl font-semibold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.78 0.1 40)" }}>{st.num}</p>
                <h3 className="text-lg font-semibold mb-2 text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>{st.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "oklch(0.8 0.01 60)", fontFamily: "'DM Sans', sans-serif" }}>{st.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── WHY US — image right, text left ── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <div>
              <p className="eyebrow mb-4">Why Choose Us</p>
              <h2
                className="text-3xl lg:text-4xl font-semibold mb-8 leading-snug"
                style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL, letterSpacing: "-0.02em" }}
              >
                Experienced, responsive, and permit-ready
              </h2>
              <ul className="space-y-4 mb-10">
                {strengths.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: TERRA }} />
                    <span className="text-base" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact#form"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium rounded-sm transition-opacity hover:opacity-85"
                style={{ backgroundColor: TERRA, color: "white", fontFamily: "'DM Sans', sans-serif" }}
              >
                Start Your Project <ArrowRight size={15} />
              </Link>
            </div>

            {/* Image */}
            <div>
              <img src="/images/riprap-outlet.jpg" alt="Graded slope with rock riprap at a storm drain outlet" loading="lazy" style={{ width: "100%", height: "auto" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS (hidden until real reviews are filled in) ── */}
      {realReviews.length > 0 && (
      <section className="py-20 lg:py-24" style={{ backgroundColor: "oklch(0.97 0.008 60)" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow mb-4">Client Reviews</p>
              <h2
                className="text-3xl lg:text-4xl font-semibold leading-snug"
                style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL, letterSpacing: "-0.02em" }}
              >
                What clients say
              </h2>
            </div>
            <div className="flex flex-wrap gap-5 text-sm font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:opacity-70" style={{ color: TERRA }}>
                See all reviews on Google <ArrowRight size={14} />
              </a>
              <Link href="/projects" className="inline-flex items-center gap-1.5 hover:opacity-70" style={{ color: TERRA }}>
                See our projects <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {realReviews.map((r, i) => (
              <figure key={i} className="p-8 bg-white rounded-sm flex flex-col" style={{ border: "1px solid oklch(0.9 0.005 60)" }}>
                <div className="mb-4 tracking-widest" style={{ color: TERRA }} aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote className="text-base leading-relaxed mb-6 flex-1" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
                  "{r.quote}"
                </blockquote>
                <figcaption className="text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  <span className="font-semibold" style={{ color: CHARCOAL }}>{r.name}</span>
                  <span style={{ color: MUTED }}> · {r.project}, {r.city}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ── CTA STRIP ── */}
      <section
        className="py-20 lg:py-24"
        style={{ backgroundColor: CHARCOAL }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <p className="eyebrow mb-3" style={{ color: "oklch(0.78 0.1 40)" }}>Get Started</p>
              <h2
                className="text-3xl lg:text-4xl font-semibold text-white leading-snug"
                style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
              >
                Have a project in mind?
              </h2>
              <p className="mt-3 text-base" style={{ color: "oklch(0.72 0.01 50)", fontFamily: "'DM Sans', sans-serif" }}>
                Reach out to discuss your project and get a quote.
              </p>
            </div>
            <Link
              href="/contact#form"
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium rounded-sm transition-opacity hover:opacity-85 whitespace-nowrap self-start lg:self-auto"
              style={{ backgroundColor: TERRA, color: "white", fontFamily: "'DM Sans', sans-serif" }}
            >
              Contact Us <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
