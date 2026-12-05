"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/herobanner/dcas_banner_logo_removed.webp",
    alt: "The Institute of Chartered Accountants of India building",
    eyebrow: "CHARTERED ACCOUNTANCY",
    title: "Build a career that counts.",
    description:
      "A clear, supported route from CA Foundation through to your final examinations.",
    course: "Explore CA courses",
    href: "/courses?stream=CA",
  },
  {
    image: "/herobanner/cs_web_graphic_updated.webp",
    alt: "The Institute of Company Secretaries of India headquarters",
    eyebrow: "COMPANY SECRETARY",
    title: "Every milestone. A clearer next step.",
    description:
      "Move from CSEET to CS Professional with focused classes, mock practice and doubt support.",
    course: "Explore CS courses",
    href: "/courses?stream=CS",
  },
  {
    image: "/herobanner/cat_banner_1920x1080_updated.webp",
    alt: "Leading Indian business school campuses",
    eyebrow: "COMMON ADMISSION TEST",
    title: "Turn your CAT ambition into a plan.",
    description:
      "Build the strategy, practice and confidence to take your next step toward a leading business school.",
    course: "Talk to a CAT mentor",
    href: "/contact#demo",
  },
  {
    image: "/herobanner/delhi_ca_school_final.webp",
    alt: "Delhi CA School students learning in a classroom",
    eyebrow: "DELHI CA SCHOOL",
    title: "Three pathways. One place to begin.",
    description:
      "Expert-led coaching for CA, CS and CAT, with online and classroom learning options.",
    course: "Explore all courses",
    href: "/courses",
  },
];

const AUTOPLAY_INTERVAL = 6500;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [focusPaused, setFocusPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const slide = slides[activeIndex];
  const isRotationPaused = focusPaused || prefersReducedMotion;

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotionPreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () =>
      motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (isRotationPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(timer);
  }, [isRotationPaused]);

  function showSlide(index: number) {
    setActiveIndex((index + slides.length) % slides.length);
  }

  return (
    <section
      aria-label="Featured courses"
      aria-roledescription="carousel"
      className="w-full bg-[#06142b] text-white"
      onFocusCapture={() => setFocusPaused(true)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setFocusPaused(false);
        }
      }}
    >
      <div
        className="relative aspect-[16/9] max-h-[760px] w-full overflow-hidden bg-[#06142b]"
        role="group"
        aria-roledescription="slide"
        aria-label={`${activeIndex + 1} of ${slides.length}: ${slide.eyebrow}`}
      >
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          fill
          priority={activeIndex === 0}
          sizes="100vw"
          className="hero-banner-image object-cover object-center"
        />
      </div>

      <div className="mx-auto grid max-w-7xl gap-5 border-t border-white/10 px-5 py-5 sm:px-7 sm:py-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10 lg:px-10">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e8c97a] sm:text-xs">
            {slide.eyebrow}
          </p>
          <h1 className="mt-1 text-xl font-semibold leading-tight text-white sm:text-2xl">
            {slide.title}
          </h1>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-white/70">
            {slide.description}
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:items-end">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={slide.href}
              className="inline-flex min-h-10 items-center gap-2 rounded bg-[#e8c97a] px-4 text-sm font-semibold text-[#09172a] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c97a]"
            >
              {slide.course}
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact#demo"
              className="inline-flex min-h-10 items-center rounded border border-white/25 px-4 text-sm font-medium text-white transition-colors hover:border-white/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book a free demo
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div
              role="group"
              aria-label={`Choose a course banner, slide ${activeIndex + 1} of ${slides.length}`}
              className="flex items-center gap-2"
            >
              {slides.map((item, index) => (
                <button
                  key={item.eyebrow}
                  type="button"
                  aria-label={`Show ${item.eyebrow.toLowerCase()} banner`}
                  aria-pressed={index === activeIndex}
                  onClick={() => showSlide(index)}
                  className={`h-2 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#e8c97a] ${
                    index === activeIndex
                      ? "w-6 bg-[#e8c97a]"
                      : "w-2 bg-white/35 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous banner"
                onClick={() => showSlide(activeIndex - 1)}
                className="grid h-9 w-9 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e8c97a]"
              >
                <ArrowLeft size={17} />
              </button>
              <button
                type="button"
                aria-label="Next banner"
                onClick={() => showSlide(activeIndex + 1)}
                className="grid h-9 w-9 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e8c97a]"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
