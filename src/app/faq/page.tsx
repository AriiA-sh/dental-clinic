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
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          Frequently asked questions
        </h1>
        <p className="mt-3 text-brand-navy-700">
          Everything you might want to know before your first visit
        </p>
      </div>

      <FaqAccordion items={faqs} />

      <div className="mt-12 rounded-3xl bg-brand-surface p-8 text-center">
        <h2 className="text-xl font-bold text-brand-navy-900">
          Still have a question?
        </h2>
        <p className="mt-2 text-sm leading-7 text-brand-navy-700">
          Our team is happy to help you choose the right treatment. Book a free
          consultation or get in touch with the clinic.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/booking"
            className="rounded-full bg-brand-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900"
          >
            Book a free consultation
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-brand-border bg-white px-6 py-3 text-sm font-semibold text-brand-navy-900 transition hover:border-brand-purple-500 hover:text-brand-purple-600"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
