import Link from "next/link";
import FaqAccordion from "./FaqAccordion";

type FaqItem = {
  id?: string;
  question: string;
  answer: string;
};

export default function FaqPreview({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:py-16 md:py-24">
      <div className="mb-8 text-center sm:mb-10">
        <h2 className="text-2xl font-bold text-brand-navy-900 sm:text-3xl">
          Frequently asked questions
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-brand-navy-700 sm:mt-3 sm:text-base">
          Answers to the questions our patients ask most
        </p>
      </div>

      <FaqAccordion items={faqs.slice(0, 4)} />

      <div className="mt-6 text-center sm:mt-8">
        <Link
          href="/faq"
          className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-brand-navy-900 underline underline-offset-4 hover:text-brand-purple-600"
        >
          View all FAQs
        </Link>
      </div>
    </section>
  );
}
