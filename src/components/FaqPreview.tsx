"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    question: "آیا هزینه مشاوره اولیه رایگان است؟",
    answer:
      "بله، اولین جلسه مشاوره و معاینه برای بررسی وضعیت دندان‌ها و ارائه پیشنهاد درمانی کاملاً رایگان است.",
  },
  {
    question: "آیا امکان پرداخت اقساطی وجود دارد؟",
    answer:
      "بله، برای اکثر خدمات (به‌خصوص ایمپلنت و ارتودنسی) امکان پرداخت اقساطی متناسب با شرایط شما فراهم است.",
  },
  {
    question: "نوبت‌دهی چقدر طول می‌کشد؟",
    answer:
      "معمولاً می‌توانید در همان هفته نوبت بگیرید. برای موارد اورژانسی، تلاش می‌کنیم در سریع‌ترین زمان ممکن شما را ویزیت کنیم.",
  },
  {
    question: "آیا خدمات کلینیک برای کودکان هم مناسب است؟",
    answer:
      "بله، بخش تخصصی دندان‌پزشکی اطفال داریم که با محیطی دوستانه، تجربه‌ای بدون استرس برای کودکان فراهم می‌کند.",
  },
];

export default function FaqPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-brand-navy-900 sm:text-3xl">
          سوالات متداول
        </h2>
        <p className="mt-3 text-brand-navy-700">
          پاسخ چند سوال پرتکرار بیماران
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-brand-border bg-white"
            >
              <button
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-brand-navy-900">
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-brand-purple-600 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-4 text-sm leading-8 text-brand-navy-700">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/faq"
          className="text-sm font-semibold text-brand-navy-900 underline underline-offset-4 hover:text-brand-purple-600"
        >
          مشاهده همه سوالات متداول
        </Link>
      </div>
    </section>
  );
}