import { getApprovedReviews } from "@/lib/content";
import TestimonialsClient from "./TestimonialsClient";

export default async function Testimonials() {
  const reviews = await getApprovedReviews();

  if (!reviews || reviews.length === 0) return null;

  return <TestimonialsClient reviews={reviews} />;
}
