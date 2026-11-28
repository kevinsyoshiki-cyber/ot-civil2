/**
 * About Page V2 — OT Civil Engineering
 * Design: Modern Editorial — clean header, split-screen content, values grid
 */
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const TERRA = "oklch(0.55 0.13 40)";
const CHARCOAL = "oklch(0.18 0.01 50)";
const BODY = "oklch(0.38 0.01 50)";

const ENGINEER_IMG = "/images/about.jpg";

const experience = [
  "Public works infrastructure projects",
  "Development plan review and permitting",
  "Storm drainage and site design",
  "Construction support and coordination",
];

const values = [
  { title: "Permit-Ready Plans", desc: "Clear, buildable documents that meet city requirements." },
  { title: "Fast Turnaround", desc: "Efficient delivery without sacrificing quality." },
  { title: "Responsive Communication", desc: "You'll always know where your project stands." },
  { title: "Bay Area Expertise", desc: "Deep knowledge of local agencies and permitting processes." },
];

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* ── PAGE HEADER ── */}
      <section className="pt-32 pb-16" style={{ borderBottom: "1px solid oklch(0.9 0.005 60)" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <p className="eyebrow mb-5">Our Story</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <h1
              className="text-4xl lg:text-6xl font-semibold leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL, letterSpacing: "-0.02em" }}
            >
              About OT Civil Engineering
            </h1>
            <p className="text-base leading-relaxed lg:pb-2" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
              A Bay Area civil engineering practice focused on small residential and development projects.
            </p>
          </div>
        </div>
      </section>

      {/* ── ABOUT CONTENT ── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Image */}
            <div className="relative">
              <img
                src={ENGINEER_IMG}
                alt="Civil engineer reviewing plans at drafting table"
                className="w-full h-80 lg:h-[460px] object-cover rounded-sm"
              />
              <div
                className="absolute -bottom-5 -right-4 lg:-right-6 px-6 py-5 rounded-sm shadow-lg"
                style={{ backgroundColor: TERRA }}
              >
                <p className="text-3xl font-bold text-white leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>10+</p>
                <p className="text-xs text-white/80 mt-1 tracking-widest uppercase" style={{ fontFamily: "'DM Sans', sans-serif" }}>Years Experience</p>
              </div>
            </div>

            {/* Text */}
            <div className="pt-4 lg:pt-6">
              <p className="eyebrow mb-4">About Us</p>
              <h2
                className="text-2xl lg:text-3xl font-semibold mb-6 leading-snug"
                style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL }}
              >
                Practical, efficient civil engineering
              </h2>
              <div className="space-y-4 text-base leading-relaxed mb-8" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>
                <p>
                  OT Civil Engineering is a Bay Area practice led by a licensed Professional Engineer with over 10 years of municipal and private-sector experience. Having worked on the public side, we know what reviewers look for, and we design plans to get through the first time.
                </p>
                <p>
                  We handle grading and drainage, PG&E service upgrades, SB9 lot splits, stormwater compliance, and ADUs, along with corrections when a city sends plans back.
                </p>
              </div>

              <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: TERRA, fontFamily: "'DM Sans', sans-serif" }}>
                Experience Includes
              </p>
              <ul className="space-y-3">
                {experience.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0" style={{ color: TERRA }} />
                    <span className="text-sm" style={{ color: BODY, fontFamily: "'DM Sans', sans-serif" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── PULL QUOTE ── */}
      <section className="py-16 lg:py-20" style={{ backgroundColor: "oklch(0.97 0.008 60)" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <div
            className="w-12 h-0.5 mx-auto mb-8"
            style={{ backgroundColor: TERRA }}
          />
          <blockquote
            className="text-2xl lg:text-3xl font-semibold italic leading-relaxed mb-8"
            style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL }}
          >
            "We focus on delivering clear, buildable, and permit-ready plans with fast turnaround and responsive communication."
          </blockquote>
          <div className="w-12 h-0.5 mx-auto mb-8" style={{ backgroundColor: TERRA }} />
          <Link
            href="/contact#form"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium rounded-sm transition-opacity hover:opacity-85"
            style={{ backgroundColor: TERRA, color: "white", fontFamily: "'DM Sans', sans-serif" }}
          >
            Work With Us <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5">Our Approach</p>
            <h2
              className="text-3xl lg:text-4xl font-semibold mb-10 leading-snug"
              style={{ fontFamily: "'Playfair Display', serif", color: CHARCOAL, letterSpacing: "-0.02em" }}
            >
              What sets us apart
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v) => (
                <div key={v.title} className="border-l-2 pl-5" style={{ borderColor: TERRA }}>
                  <h3 className="text-base font-semibold mb-1" style={{ fontFamily: "'DM Sans', sans-serif", color: CHARCOAL }}>
                    {v.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "oklch(0.5 0.01 50)", fontFamily: "'DM Sans', sans-serif" }}>
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
