'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronRight, ChevronLeft, Quote } from 'lucide-react';

interface Review {
  id: string;
  patient_name: string;
  rating: number;
  comment: string;
  treatment_type: string;
  created_at: string;
}

export default function TestimonialsClient({ reviews }: { reviews: Review[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // چرخش خودکار هر ۵ ثانیه
  useEffect(() => {
    if (!isAutoPlaying || reviews.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, reviews.length]);

  if (!reviews || reviews.length === 0) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section 
      className="relative overflow-hidden py-10 bg-brand-surface border-y border-brand-border/60"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="container mx-auto px-4">
        {/* عنوان بخش */}
        <div className="text-center max-w-xl mx-auto space-y-2 mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple-600 bg-brand-purple-100 px-3 py-1 rounded-full">
            نظرات بیماران
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-navy-900">
            تجربه مراجعین کلینیک
          </h2>
        </div>

        {/* استک سه بعدی کارت‌ها */}
        <div className="relative h-[250px] sm:h-[230px] w-full max-w-4xl mx-auto flex items-center justify-center overflow-hidden">
          {reviews.map((review, index) => {
            const total = reviews.length;
            let diff = (index - currentIndex) % total;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            const isActive = diff === 0;
            const isPrev = diff === -1 || (currentIndex === 0 && index === total - 1);
            const isNext = diff === 1 || (currentIndex === total - 1 && index === 0);

            // فقط کارت فعال و کارت‌های چپ/راست رندر شوند
            if (!isActive && !isPrev && !isNext && total > 2) return null;

            return (
              <motion.div
                key={review.id}
                initial={false}
                animate={{
                  x: diff === 0 ? "0%" : diff === 1 || (currentIndex === total - 1 && index === 0) ? "-68%" : "68%",
                  scale: isActive ? 1 : 0.82,
                  opacity: isActive ? 1 : 0.45,
                  zIndex: isActive ? 20 : 10,
                  filter: isActive ? "blur(0px)" : "blur(1px)",
                }}
                transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                onClick={() => setCurrentIndex(index)}
                className={`absolute w-[300px] sm:w-[380px] bg-white rounded-2xl p-5 border shadow-sm transition-shadow cursor-pointer select-none ${
                  isActive 
                    ? "border-brand-purple-500/50 shadow-xl ring-1 ring-brand-purple-500/20" 
                    : "border-brand-border hover:opacity-75"
                }`}
              >
                <Quote className="absolute top-4 left-4 text-brand-purple-600/10 size-10 pointer-events-none" />

                <div className="space-y-3 relative z-10">
                  {/* اطلاعات کاربر و امتیاز */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="size-9 rounded-full bg-gradient-to-br from-brand-purple-600 to-indigo-700 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                        {review.patient_name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-brand-navy-900 text-sm">{review.patient_name}</h4>
                        <span className="text-[11px] text-brand-purple-600 font-medium">
                          {review.treatment_type}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg">
                      <Star size={13} className="text-amber-400 fill-amber-400" />
                      <span className="text-xs font-bold text-amber-800">{review.rating}.0</span>
                    </div>
                  </div>

                  {/* متن نظر */}
                  <p className="text-xs sm:text-sm text-brand-navy-800 leading-relaxed line-clamp-3 font-normal pt-1">
                    «{review.comment}»
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* دکمه‌های ناوبری و نقاط indicator */}
        <div className="flex items-center justify-center gap-4 mt-4">
          <button
            onClick={handlePrev}
            className="p-2 rounded-full bg-white border border-brand-border text-brand-navy-900 hover:bg-brand-purple-600 hover:text-white transition-all shadow-sm"
            aria-label="نظر قبلی"
          >
            <ChevronRight size={18} />
          </button>

          <div className="flex items-center gap-1.5">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  currentIndex === index
                    ? 'w-6 bg-brand-purple-600'
                    : 'w-2 bg-brand-border hover:bg-brand-navy-700'
                }`}
                aria-label={`اسلاید ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-2 rounded-full bg-white border border-brand-border text-brand-navy-900 hover:bg-brand-purple-600 hover:text-white transition-all shadow-sm"
            aria-label="نظر بعدی"
          >
            <ChevronLeft size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}