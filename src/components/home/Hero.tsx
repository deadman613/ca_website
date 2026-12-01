"use client";

import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { useRef, useState, useEffect } from "react";

const bullets = [
  "CA Foundation to CA Final coaching",
  "CSEET to CS Professional coaching",
  "CAT coaching for IIM and B-school aspirants",
  "Online and offline batches available",
  "Expert faculty and regular mock tests",
  "Free demo class before enrolment",
];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
  }, []);

  return (
    <section
      className="relative min-h-[980px] w-full overflow-hidden sm:min-h-[900px] lg:min-h-[760px]"
    >
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          LAYER 1 — Full-bleed video background
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/herosection2.png')" }}
      >
        {/* VIDEO */}
        <video
          ref={videoRef}
          autoPlay
          muted={muted}
          loop
          playsInline
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            videoLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ objectPosition: "center center" }}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Mute button — bottom-left of video */}
        <button
          onClick={() => {
            setMuted((m) => {
              if (videoRef.current) videoRef.current.muted = !m;
              return !m;
            });
          }}
          className="absolute bottom-5 left-5 z-20 flex items-center gap-1.5 text-white/60 hover:text-white transition-colors text-xs"
          title={muted ? "Unmute" : "Mute"}
        >
          {muted ? (
            /* muted icon */
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.5 12A4.5 4.5 0 0 0 14 8V11.18L16.45 13.63A4.43 4.43 0 0 0 16.5 12zM19 12a7 7 0 0 1-.36 2.22L20 15.57A9 9 0 0 0 21 12a9 9 0 0 0-7-8.77V5.29A7 7 0 0 1 19 12zM4.27 3L3 4.27 7.73 9H3v6h4l5 5V13.27l4.25 4.25A6.92 6.92 0 0 1 14 19.54V21.23A9 9 0 0 0 17.69 18.24L19.73 20.27 21 19 3 1zM12 4 9.91 6.09 12 8.18z"/>
            </svg>
          ) : (
            /* unmuted icon */
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zm2.5-.9V12A7 7 0 0 1 14 19v1.76A9 9 0 0 0 21 12a9 9 0 0 0-7-8.77V5.07A7 7 0 0 1 19 11.1z"/>
            </svg>
          )}
          <span>{muted ? "Unmuted" : "Muted"}</span>
        </button>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          LAYER 2 — Right text panel with
          diagonal left edge (clip-path)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="absolute inset-0 flex items-center bg-navy/95 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[64%] lg:bg-navy">
        {/* Inner dot-grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(201,168,76,0.12) 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glow blob */}
        <div
          className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)" }}
        />

        {/* ── CONTENT ── */}
        <div className="relative z-10 mx-auto w-full max-w-3xl px-6 py-24 sm:px-10 lg:mx-0 lg:py-12 lg:pl-24 lg:pr-10">

          {/* Discovery badge */}
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
            style={{ background: "rgba(201,168,76,0.18)", border: "1px solid rgba(201,168,76,0.4)" }}
          >
            <Star size={12} className="text-gold fill-gold" />
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: "#E8C97A" }}
            >
              Delhi CA School
            </span>
          </div>

          <p className="mb-2 text-sm font-semibold tracking-wide text-gold-light sm:text-base">
            Your Journey, Structured.
          </p>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
            CA | CS | CAT
          </p>
          <p className="mb-5 text-xs leading-relaxed text-white/65">
            Structured preparation designed to keep students on track—whether
            it&apos;s CA, CS or CAT.
          </p>
          <h1
            className="mb-4 font-bold leading-tight"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.65rem, 2.8vw, 2.5rem)",
              letterSpacing: "-0.01em",
              color: "#ffffff",
            }}
          >
            CA, CS and CAT Coaching in Delhi: Your Journey, Structured
          </h1>

          <p className="mb-3 text-sm font-medium leading-relaxed text-white/90 sm:text-base">
            Structured course guidance, exam preparation resources and expert
            coaching for CA, CS and CAT aspirants in Delhi.
          </p>
          <p className="mb-3 text-xs leading-relaxed text-white/75 sm:text-sm">
            Delhi CA School is a CA coaching institute in Delhi that also offers
            company secretary coaching and MBA entrance coaching for CAT.
            Whether you are starting your CA journey, preparing for CS levels or
            targeting IIMs through CAT, we provide structured programmes
            designed to keep you on track.
          </p>
          <p className="mb-5 text-xs leading-relaxed text-white/75 sm:text-sm">
            Our coaching combines live classes, recorded lectures, study
            material, regular tests and doubt support. Students can choose
            online classes or offline classroom batches in Delhi based on their
            schedule and learning preference.
          </p>

          <div className="mb-6 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
            {bullets.map((point) => (
              <div key={point} className="flex items-start gap-2.5">
                {/* Circle outline checkmark — matches JK Shah style */}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: "#C9A84C" }}
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M8 12l3 3 5-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-sm leading-snug text-white/80">{point}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact#demo"
              className="inline-flex items-center justify-center gap-2 rounded-md font-bold transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "#C9A84C",
                color: "var(--color-navy)",
                fontSize: "0.9rem",
                padding: "0.8rem 1.25rem",
                boxShadow: "0 4px 20px rgba(201,168,76,0.35)",
              }}
            >
              Book a Free Demo Class
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Talk to a Counsellor
            </Link>
          </div>
          <p className="mt-5 text-xs font-semibold leading-relaxed tracking-wide text-white/75">
            500+ CAs made | Qualified CA and CS faculty | Expert CAT mentors |
            Online and offline batches
          </p>
        </div>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          LAYER 3 — Thin top gradient for navbar
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div
        className="absolute top-0 left-0 right-0 h-24 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,60,158,0.55) 0%, transparent 100%)",
        }}
      />
    </section>
  );
}
