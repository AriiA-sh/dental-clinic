"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

type FaqItem = {
  id?: string;
  question: string;
  answer: string;
};

export default function FaqAccordion({
  items,
  defaultOpen = 0,
}: {
  items: FaqItem[];
  defaultOpen?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <div className="flex flex-col gap-2.5 sm:gap-3">
      {items.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={faq.id ?? faq.question}
            className="overflow-hidden rounded-2xl border border-brand-border bg-white"
          >
            <button
              type="button"
              onClick={() => toggle(i)}
              className="flex min-h-14 w-full items-center justify-between gap-3 px-4 py-4 text-start sm:gap-4 sm:px-5"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-medium leading-6 text-brand-navy-900 sm:text-base">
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
                  <p className="px-4 pb-4 text-sm leading-7 text-brand-navy-700 sm:px-5 sm:pb-5 sm:leading-8">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
