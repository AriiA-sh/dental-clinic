import { createClient } from "@/lib/supabase/server";
import TestimonialsClient from "./TestimonialsClient";

export default async function Testimonials() {
  const supabase = await createClient();

  // دریافت ۱۰ نظر تاییدشده جدید
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("is_approved", true)
    .order("created_at", { ascending: false })
    .limit(10);

  if (!reviews || reviews.length === 0) return null;

  return <TestimonialsClient reviews={reviews} />;
}