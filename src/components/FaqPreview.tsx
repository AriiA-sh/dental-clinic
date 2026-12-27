import Link from "next/link";
import FaqAccordion from "./FaqAccordion";

type FaqItem = {
  id?: string;
  question: string;
  answer: string;
};

export default function FaqPreview({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-brand-navy-900 sm:text-3xl">
          Frequently asked questions
        </h2>
        <p className="mt-3 text-brand-navy-700">
          Answers to the questions our patients ask most
        </p>
      </div>

      <FaqAccordion items={faqs.slice(0, 4)} />

      <div className="mt-8 text-center">
        <Link
          href="/faq"
          className="text-sm font-semibold text-brand-navy-900 underline underline-offset-4 hover:text-brand-purple-600"
        >
          View all FAQs
        </Link>
      </div>
    </section>
  );
}
