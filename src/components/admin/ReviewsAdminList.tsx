"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X, Trash2, Star } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export interface AdminReview {
  id: string;
  patient_name: string;
  rating: number;
  comment: string;
  treatment_type: string;
  is_approved: boolean;
  created_at: string;
}

export default function ReviewsAdminList({
  reviews,
}: {
  reviews: AdminReview[];
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  const toggleApproval = async (review: AdminReview) => {
    setBusyId(review.id);
    const supabase = createClient();
    await supabase
      .from("reviews")
      .update({ is_approved: !review.is_approved })
      .eq("id", review.id);
    setBusyId(null);
    router.refresh();
  };

  const deleteReview = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }
    setBusyId(id);
    const supabase = createClient();
    await supabase.from("reviews").delete().eq("id", id);
    setBusyId(null);
    router.refresh();
  };

  if (reviews.length === 0) {
    return (
      <p className="rounded-2xl border border-brand-border bg-white p-8 text-center text-brand-navy-700">
        No reviews have been submitted yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-sm">
      <table className="w-full min-w-[720px] text-start text-sm">
        <thead className="border-b border-brand-border bg-brand-surface text-brand-navy-700">
          <tr>
            <th className="p-4 text-start font-semibold">Patient name</th>
            <th className="p-4 text-start font-semibold">Treatment</th>
            <th className="p-4 text-start font-semibold">Rating</th>
            <th className="p-4 text-start font-semibold">Review</th>
            <th className="p-4 text-start font-semibold">Status</th>
            <th className="p-4 text-start font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-border">
          {reviews.map((review) => (
            <tr key={review.id} className="hover:bg-brand-surface/50">
              <td className="p-4 font-medium text-brand-navy-900">
                {review.patient_name}
              </td>
              <td className="p-4 text-brand-navy-700">
                {review.treatment_type || "—"}
              </td>
              <td className="p-4">
                <div className="flex text-amber-400">
                  {Array.from({
                    length: Math.max(0, Math.min(5, review.rating)),
                  }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400" />
                  ))}
                </div>
              </td>
              <td className="max-w-xs truncate p-4 text-brand-navy-700">
                {review.comment}
              </td>
              <td className="p-4">
                <span
                  className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                    review.is_approved
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-amber-50 text-amber-600"
                  }`}
                >
                  {review.is_approved ? "Approved" : "Pending approval"}
                </span>
              </td>
              <td className="p-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => toggleApproval(review)}
                    disabled={busyId === review.id}
                    className={`rounded-xl border p-2 transition disabled:opacity-40 ${
                      review.is_approved
                        ? "border-amber-200 text-amber-600 hover:bg-amber-50"
                        : "border-emerald-200 text-emerald-600 hover:bg-emerald-50"
                    }`}
                    title={review.is_approved ? "Unapprove" : "Approve review"}
                  >
                    {review.is_approved ? <X size={16} /> : <Check size={16} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteReview(review.id)}
                    disabled={busyId === review.id}
                    className="rounded-xl border border-red-200 p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-40"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
