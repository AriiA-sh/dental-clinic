export const revalidate = 60;

import Link from "next/link";
import { getFaqs } from "@/lib/content";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata = {
  title: "Frequently Asked Questions | Bright Smile Dental Clinic",
  description:
    "Answers to common questions about consultations, treatments, payment plans, children's dentistry and visiting Bright Smile Dental Clinic.",
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <div className="mb-8 text-center sm:mb-12">
        <h1 className="text-2xl font-bold leading-tight text-brand-navy-900 sm:text-3xl">
          Frequently asked questions
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-brand-navy-700 sm:mt-3 sm:text-base">
          Everything you might want to know before your first visit
        </p>
      </div>

      <FaqAccordion items={faqs} />

      <div className="mt-9 rounded-3xl bg-brand-surface p-5 text-center sm:mt-12 sm:p-8">
        <h2 className="text-lg font-bold text-brand-navy-900 sm:text-xl">
          Still have a question?
        </h2>
        <p className="mt-2 text-sm leading-7 text-brand-navy-700">
          Our team is happy to help you choose the right treatment. Book a free
          consultation or get in touch with the clinic.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-2.5 sm:mt-6 sm:flex-row sm:gap-3">
          <Link
            href="/booking"
            className="flex min-h-12 items-center justify-center rounded-full bg-brand-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900"
          >
            Book a free consultation
          </Link>
          <Link
            href="/contact"
            className="flex min-h-12 items-center justify-center rounded-full border border-brand-border bg-white px-6 py-3 text-sm font-semibold text-brand-navy-900 transition hover:border-brand-purple-500 hover:text-brand-purple-600"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
