import { createClient } from "@/lib/supabase/server";
import ReviewsAdminList from "@/components/admin/ReviewsAdminList";

export const metadata = {
  title: "Patient reviews | Bright Smile Dental Clinic",
};

export default async function AdminReviewsPage() {
  const supabase = await createClient();
  const { data: reviews, error } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6 p-6 md:p-10">
      <div>
        <h1 className="text-2xl font-bold text-brand-navy-900">
          Manage patient reviews
        </h1>
        <p className="mt-1 text-sm text-brand-navy-700">
          Approve, reject or delete reviews submitted through the website
        </p>
      </div>

      {error && (
        <p className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          Could not load reviews: {error.message}
        </p>
      )}

      <ReviewsAdminList reviews={reviews ?? []} />
    </div>
  );
}
