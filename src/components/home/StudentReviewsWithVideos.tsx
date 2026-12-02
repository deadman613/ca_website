"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data/faqs";
import TiltCard from "@/components/motion/TiltCard";
import SectionHeading from "@/components/ui/SectionHeading";

function StudentProfile({ name, photo }: { name: string; photo?: string }) {
  const [imageUnavailable, setImageUnavailable] = useState(!photo);
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <span
      aria-hidden="true"
      className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-navy/5 text-sm font-semibold text-navy"
    >
      {!imageUnavailable && photo && (
        <Image
          alt=""
          className="object-cover"
          fill
          onError={() => setImageUnavailable(true)}
          sizes="48px"
          src={photo}
          unoptimized
        />
      )}
      {imageUnavailable && initials}
    </span>
  );
}

export default function StudentReviewsWithVideos() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const moveCarousel = useCallback((direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const card = carousel.querySelector<HTMLElement>("[data-review-card]");
    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 24;
    const distance = card ? card.offsetWidth + gap : carousel.clientWidth;
    const atEnd =
      carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 2;

    if (direction > 0 && atEnd) {
      carousel.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }

    carousel.scrollBy({ left: direction * distance, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (testimonials.length < 2 || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const intervalId = window.setInterval(() => moveCarousel(1), 5000);
    return () => window.clearInterval(intervalId);
  }, [isPaused, moveCarousel]);

  return (
    <section aria-label="Student reviews" className="section-padding overflow-hidden bg-off-white">
      <div className="container-wide">
        <div className="mb-12">
          <SectionHeading
            label="Student Reviews"
            title="What Our Students Say"
            subtitle="Hear from students about their preparation and learning experience."
            align="center"
          />
        </div>

        {testimonials.length > 1 && (
          <div className="mb-6 flex justify-end">
            <div className="flex gap-2">
              <button
                aria-label="Previous reviews"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy shadow-sm transition-colors hover:border-gold hover:bg-gold/10"
                onClick={() => moveCarousel(-1)}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                type="button"
              >
                <ArrowLeft aria-hidden="true" size={18} />
              </button>
              <button
                aria-label="Next reviews"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy shadow-sm transition-colors hover:border-gold hover:bg-gold/10"
                onClick={() => moveCarousel(1)}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                type="button"
              >
                <ArrowRight aria-hidden="true" size={18} />
              </button>
            </div>
          </div>
        )}

        <div
          aria-label="Student reviews"
          className={`flex gap-4 pb-4 sm:gap-5 ${testimonials.length > 1 ? "snap-x snap-mandatory overflow-x-auto scroll-smooth" : "justify-center"}`}
          ref={carouselRef}
          role="region"
          tabIndex={0}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setIsPaused(false);
            }
          }}
        >
          {testimonials.map((testimonial) => (
            <TiltCard
              className={`${testimonials.length > 1 ? "min-w-[85%] snap-start sm:min-w-[calc(50%-0.625rem)] lg:min-w-[calc(33.333%-0.875rem)]" : "w-full max-w-md"} rounded-2xl`}
              key={testimonial.id}
              tilt={2.5}
            >
              <article
                className="flex aspect-[4/3] w-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                data-review-card
              >
                <div className="mb-4 flex items-center justify-between">
                  <Quote aria-hidden="true" className="text-gold/60" size={22} />
                  <div
                    aria-label={`${testimonial.rating} out of 5 stars`}
                    className="flex gap-1"
                    role="img"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        aria-hidden="true"
                        className={
                          index < testimonial.rating
                            ? "fill-gold text-gold"
                            : "text-slate-200"
                        }
                        key={`${testimonial.id}-star-${index}`}
                        size={15}
                      />
                    ))}
                  </div>
                </div>
                <p className="flex-1 overflow-y-auto text-sm leading-6 text-secondary">
                  &ldquo;{testimonial.review}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <StudentProfile
                    name={testimonial.name}
                    photo={testimonial.photo}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy">
                      {testimonial.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted">
                      {testimonial.qualification}
                      {testimonial.rank ? ` · ${testimonial.rank}` : ""}
                    </p>
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
