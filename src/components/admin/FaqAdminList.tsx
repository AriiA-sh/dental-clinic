"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Faq = {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
};

export default function FaqAdminList({ faqs }: { faqs: Faq[] }) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, question: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${question}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    setDeletingId(id);
    const supabase = createClient();
    await supabase.from("faqs").delete().eq("id", id);
    setDeletingId(null);
    router.refresh();
  };

  if (faqs.length === 0) {
    return (
      <p className="rounded-2xl border border-brand-border bg-white p-8 text-center text-brand-navy-700">
        No questions have been added yet.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((faq) => (
        <div
          key={faq.id}
          className="flex items-center justify-between gap-4 rounded-2xl border border-brand-border bg-white p-5"
        >
          <div className="min-w-0">
            <h3 className="font-bold text-brand-navy-900">{faq.question}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-brand-navy-700">
              {faq.answer}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`/admin/faqs/${faq.id}/edit`}
              className="flex size-9 items-center justify-center rounded-lg border border-brand-border text-brand-navy-700 transition hover:border-brand-purple-500 hover:text-brand-purple-600"
              aria-label="Edit"
            >
              <Pencil size={16} />
            </Link>
            <button
              type="button"
              onClick={() => handleDelete(faq.id, faq.question)}
              disabled={deletingId === faq.id}
              className="flex size-9 items-center justify-center rounded-lg border border-brand-border text-brand-navy-700 transition hover:border-red-400 hover:text-red-500 disabled:opacity-40"
              aria-label="Delete"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
