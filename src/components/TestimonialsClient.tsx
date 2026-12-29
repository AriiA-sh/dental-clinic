"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star, ChevronRight, ChevronLeft, Quote } from "lucide-react";

interface Review {
  id: string;
  patient_name: string;
  rating: number;
  comment: string;
  treatment_type: string;
  created_at: string;
}

function ReviewBody({ review }: { review: Review }) {
  return (
    <div className="relative z-10 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-purple-600 bg-gradient-to-br from-brand-purple-600 to-indigo-700 text-sm font-bold text-white shadow-sm">
            {review.patient_name.charAt(0)}
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold leading-5 text-brand-navy-900">
              {review.patient_name}
            </h4>
            <span className="mt-0.5 block text-[11px] font-medium leading-4 text-brand-purple-600">
              {review.treatment_type}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-0.5 rounded-lg border border-amber-200 bg-amber-50 px-2 py-0.5">
          <Star size={13} className="fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-amber-800">
            {review.rating}.0
          </span>
        </div>
      </div>

      <p className="pt-0.5 text-[13px] font-normal leading-6 text-brand-navy-800 sm:text-sm sm:leading-relaxed">
        “{review.comment}”
      </p>
    </div>
  );
}

export default function TestimonialsClient({ reviews }: { reviews: Review[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const programmaticScrollRef = useRef(false);
  const scrollEndTimer = useRef<number | null>(null);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (!isAutoPlaying || reviews.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, reviews.length]);

  // Keep the native mobile swipe track in sync with arrows, dots and autoplay.
  useEffect(() => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const card = track.children[currentIndex] as HTMLElement | undefined;
    if (!card) return;
    const left = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    const target = Math.max(0, left);
    if (Math.abs(track.scrollLeft - target) > 12) {
      programmaticScrollRef.current = true;
      track.scrollTo({ left: target, behavior: "smooth" });
      window.setTimeout(() => {
        programmaticScrollRef.current = false;
      }, 500);
    }
  }, [currentIndex]);

  useEffect(() => {
    return () => {
      if (scrollEndTimer.current) window.clearTimeout(scrollEndTimer.current);
    };
  }, []);

  if (!reviews || reviews.length === 0) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setIsAutoPlaying(false);
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
    setIsAutoPlaying(true);
  };

  const handleMobileScroll = () => {
    if (programmaticScrollRef.current) return;
    if (scrollEndTimer.current) window.clearTimeout(scrollEndTimer.current);
    scrollEndTimer.current = window.setTimeout(() => {
      const track = mobileTrackRef.current;
      if (!track) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      Array.from(track.children).forEach((child, index) => {
        const el = child as HTMLElement;
        const cardCenter = el.offsetLeft + el.offsetWidth / 2;
        const distance = Math.abs(cardCenter - center);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });
      setCurrentIndex(bestIndex);
    }, 90);
  };

  return (
    <section
      className="relative overflow-hidden border-y border-brand-border/60 bg-brand-surface py-8 sm:py-10"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="container mx-auto px-4">
        {/* Section heading */}
        <div className="mx-auto mb-6 max-w-xl space-y-2 text-center sm:mb-8">
          <span className="inline-block rounded-full bg-brand-purple-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-purple-600">
            Patient reviews
          </span>
          <h2 className="text-2xl font-extrabold text-brand-navy-900 sm:text-3xl">
            What our patients say
          </h2>
        </div>

        {/* Mobile: native horizontal swipe carousel, full review text */}
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          onTouchStart={() => setIsAutoPlaying(false)}
          onTouchEnd={() => setIsAutoPlaying(true)}
          aria-label="Patient reviews"
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory touch-pan-x gap-3 overflow-x-auto px-4 pb-2 sm:hidden"
        >
          {reviews.map((review) => (
            <article
              key={review.id}
              className="relative w-[88%] shrink-0 snap-center rounded-2xl border border-brand-purple-500/40 bg-white p-4 shadow-[0_10px_28px_-14px_rgba(124,58,237,0.35)] ring-1 ring-brand-purple-500/10"
            >
              <Quote className="pointer-events-none absolute left-4 top-4 size-10 text-brand-purple-600/10" />
              <ReviewBody review={review} />
            </article>
          ))}
        </div>

        {/* Tablet / desktop: 3D card stack */}
        <div
          className="relative mx-auto hidden h-[260px] w-full max-w-4xl touch-pan-y items-center justify-center overflow-hidden sm:flex"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {reviews.map((review, index) => {
            const total = reviews.length;
            let diff = (index - currentIndex) % total;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            const isActive = diff === 0;
            const isPrev =
              diff === -1 || (currentIndex === 0 && index === total - 1);
            const isNext =
              diff === 1 || (currentIndex === total - 1 && index === 0);

            // Only render the active card and the cards on either side
            if (!isActive && !isPrev && !isNext && total > 2) return null;

            return (
              <motion.div
                key={review.id}
                initial={false}
                animate={{
                  x:
                    diff === 0
                      ? "0%"
                      : diff === 1 ||
                          (currentIndex === total - 1 && index === 0)
                        ? "-68%"
                        : "68%",
                  scale: isActive ? 1 : 0.82,
                  opacity: isActive ? 1 : 0.45,
                  zIndex: isActive ? 20 : 10,
                  filter: isActive ? "blur(0px)" : "blur(1px)",
                }}
                transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                onClick={() => setCurrentIndex(index)}
                className={`absolute w-[380px] max-w-[calc(100%-2rem)] cursor-pointer select-none rounded-2xl border bg-white p-5 shadow-sm transition-shadow ${
                  isActive
                    ? "block border-brand-purple-500/50 shadow-xl ring-1 ring-brand-purple-500/20"
                    : "hidden border-brand-border hover:opacity-75 sm:block"
                }`}
              >
                <Quote className="pointer-events-none absolute left-4 top-4 size-10 text-brand-purple-600/10" />
                <ReviewBody review={review} />
              </motion.div>
            );
          })}
        </div>

        {/* Navigation buttons and indicator dots */}
        {reviews.length > 1 && (
          <div className="mt-3 flex items-center justify-center gap-3 sm:mt-4 sm:gap-4">
            <button
              type="button"
              onClick={handlePrev}
              className="flex size-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-navy-900 shadow-sm transition-all hover:bg-brand-purple-600 hover:text-white active:scale-95 sm:size-10"
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  className="flex h-11 w-8 items-center justify-center rounded-full"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={currentIndex === index ? "true" : undefined}
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      currentIndex === index
                        ? "w-5 bg-brand-purple-600"
                        : "w-2 bg-brand-border"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="flex size-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-navy-900 shadow-sm transition-all hover:bg-brand-purple-600 hover:text-white active:scale-95 sm:size-10"
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
