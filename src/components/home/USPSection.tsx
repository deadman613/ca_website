import Link from "next/link";
import {
  Award,
  BookOpenCheck,
  MessageCircle,
  Target,
  Video,
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Rank-Holder Faculty",
    description:
      "Learn from experienced faculty who understand the CA, CS and CAT exam journey and what it takes to succeed. Our faculty have helped 500+ students become CAs, making us a trusted choice for CA coaching in Delhi.",
  },
  {
    icon: Target,
    title: "Exam-Pattern Tests",
    description:
      "Practise with timed mock papers designed around exam patterns, with detailed solutions to learn from every attempt. Sectional tests for CAT and chapter-wise tests for CA and CS.",
  },
  {
    icon: BookOpenCheck,
    title: "Personal Evaluation",
    description:
      "Get your answers reviewed by faculty, with clear feedback to help you improve beyond self-scored MCQs.",
  },
  {
    icon: BookOpenCheck,
    title: "Concise Study Notes",
    description:
      "Revise with focused notes, flowcharts and exam callouts made to support quick, confident revision.",
  },
  {
    icon: Video,
    title: "Recorded Lectures",
    description:
      "Study at your own pace. Pause, replay and revisit recorded lessons whenever it suits your schedule.",
  },
  {
    icon: MessageCircle,
    title: "Doubt Resolution",
    description:
      "Ask questions and get helpful explanations from faculty, so you can keep moving forward with clarity.",
  },
];

export default function USPSection() {
  return (
    <section
      aria-labelledby="why-students-choose-title"
      className="section-padding bg-white"
      id="why-delhi-ca-school"
    >
      <div className="container-wide">
        <header className="mx-auto mb-12 max-w-3xl text-center">
          <span className="section-label">Why Students Choose Us</span>
          <h2
            className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl"
            id="why-students-choose-title"
          >
            Everything You Need to Crack CA, CS and CAT
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-secondary sm:text-base">
            Expert teaching, focused practice, and the support you need at every
            stage of your preparation—whether it&apos;s CA, CS or CAT.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, description }) => (
            <article
              className="rounded-2xl border border-slate-200 bg-off-white p-6 sm:p-7"
              key={title}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold-muted">
                <Icon aria-hidden="true" size={21} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-secondary">
                {description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/contact#demo" className="btn-primary">
            Book a Free Demo Class
          </Link>
          <Link href="/contact" className="btn-secondary">
            Talk to a Counsellor
          </Link>
        </div>
      </div>
    </section>
  );
}
