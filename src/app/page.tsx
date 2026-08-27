import Hero from "@/components/Hero";
import ServicesOverview from "@/components/ServicesOverview";
import StatsCounter from "@/components/StatsCounter";
import Testimonials from "@/components/Testimonials";
import SubmitReviewForm from "@/components/SubmitReviewForm";
import FaqPreview from "@/components/FaqPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <StatsCounter />
      <Testimonials />
      <section className="bg-brand-surface pb-12 px-4">
        <div className="mx-auto max-w-xl">
          <SubmitReviewForm />
        </div>
      </section>
      <FaqPreview />
    </>
  );
}