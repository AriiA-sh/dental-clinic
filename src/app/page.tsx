export const revalidate = 60;

import Hero from "@/components/Hero";
import ServicesOverview from "@/components/ServicesOverview";
import StatsCounter from "@/components/StatsCounter";
import Testimonials from "@/components/Testimonials";
import SubmitReviewForm from "@/components/SubmitReviewForm";
import FaqPreview from "@/components/FaqPreview";
import { getFaqs } from "@/lib/content";

export default async function Home() {
  const faqs = await getFaqs();

  return (
    <>
      <Hero />
      <ServicesOverview />
      <StatsCounter />
      <Testimonials />
      <section className="bg-brand-surface px-4 pb-12 sm:pb-16">
        <div className="mx-auto max-w-xl">
          <SubmitReviewForm />
        </div>
      </section>
      <FaqPreview faqs={faqs} />
    </>
  );
}
