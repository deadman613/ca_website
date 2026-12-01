"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const programs = [
  {
    tag: "CA Coaching",
    title: "CA Coaching in Delhi",
    description:
      "Build a strong foundation and prepare for every stage of the Chartered Accountancy journey with structured coaching, expert faculty and regular practice.",
    coverageLabel: "Levels covered",
    levels: ["CA Foundation", "CA Intermediate", "CA Final"],
    eligibility:
      "After Class XII (Foundation) / After Foundation or Direct Entry (Intermediate) / After Intermediate + Articleship (Final)",
    href: "/courses?stream=CA",
    cta: "Explore CA Courses",
    keywordLine:
      "Looking for the best coaching for CA in Delhi? Our CA programmes are designed to build strong fundamentals and exam readiness at every level.",
  },
  {
    tag: "CS Coaching",
    title: "CS Coaching in Delhi",
    description:
      "Start your Company Secretary journey with structured coaching across all CS levels. Build legal knowledge, compliance skills and professional expertise step by step.",
    coverageLabel: "Levels covered",
    levels: ["CSEET", "CS Executive", "CS Professional"],
    eligibility:
      "After Class XII (CSEET) / After CSEET (Executive) / After CS Executive (Professional)",
    href: "/courses?stream=CS",
    cta: "Explore CS Courses",
    keywordLine:
      "Looking for CS coaching in Delhi or company secretary coaching? Our CS coaching classes cover every stage of the Company Secretary journey—from CSEET to Professional.",
  },
  {
    tag: "CAT Coaching",
    title: "CAT Coaching in Delhi",
    description:
      "Prepare for IIMs and top B-schools with structured MBA entrance coaching. Build speed, strategy and percentile-focused preparation across all three CAT sections.",
    coverageLabel: "Sections covered",
    levels: [
      "VARC (Verbal Ability and Reading Comprehension)",
      "DILR (Data Interpretation and Logical Reasoning)",
      "QA (Quantitative Aptitude)",
    ],
    eligibility: "Final-year students / Graduates",
    href: "/contact#demo",
    cta: "Explore CAT Courses",
    keywordLine:
      "Looking for a CAT coaching institute in Delhi? Our MBA entrance coaching is designed to build speed, strategy and percentile-focused preparation.",
  },
];

export default function CourseOverview() {
  return (
    <section className="section-padding bg-off-white">
      <div className="container-wide">
        <SectionHeading
          label="Our Programs"
          title="Choose Your Journey: CA, CS or CAT"
          subtitle="Structured programs designed for every stage of your professional preparation. Pick your stream, then your level."
          align="center"
          className="mb-14"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {programs.map((program) => (
            <article
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
              key={program.tag}
            >
              <span className="section-label">{program.tag}</span>
              <h3 className="mt-3 font-playfair text-2xl font-bold text-navy">
                {program.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-secondary">
                {program.description}
              </p>
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-navy">
                  {program.coverageLabel}
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-secondary">
                  {program.levels.map((level) => (
                    <li className="flex gap-2" key={level}>
                      <span aria-hidden="true" className="text-gold-muted">•</span>
                      <span>{level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-5 text-secondary">
                <span className="font-semibold text-navy">Eligibility: </span>
                {program.eligibility}
              </p>
              <Link
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold-muted"
                href={program.href}
              >
                {program.cta}
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
              <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-5 text-muted">
                {program.keywordLine}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm leading-6 text-secondary">
          Looking for the best CA institute in Delhi, CS coaching in Delhi or CAT
          coaching institute? Whichever stream you choose, start with a free demo.{" "}
          <Link
            className="font-semibold text-navy underline decoration-gold underline-offset-4"
            href="/courses"
          >
            View All Courses
          </Link>
        </p>
      </div>
    </section>
  );
}
