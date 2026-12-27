"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type FaqFormData = {
  id?: string;
  question: string;
  answer: string;
  sort_order: number;
};

const emptyFaq: FaqFormData = {
  question: "",
  answer: "",
  sort_order: 0,
};

export default function FaqForm({ initialData }: { initialData?: FaqFormData }) {
  const router = useRouter();
  const [data, setData] = useState<FaqFormData>(initialData ?? emptyFaq);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isEditing = !!initialData?.id;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const supabase = createClient();
    const payload = {
      question: data.question,
      answer: data.answer,
      sort_order: data.sort_order,
    };

    const result = isEditing
      ? await supabase.from("faqs").update(payload).eq("id", data.id)
      : await supabase.from("faqs").insert(payload);

    setSaving(false);

    if (result.error) {
      setError("Something went wrong: " + result.error.message);
      return;
    }

    router.push("/admin/faqs");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <div className="mb-4">
          <label
            htmlFor="faq-question"
            className="mb-1.5 block text-sm font-medium text-brand-navy-800"
          >
            Question
          </label>
          <input
            id="faq-question"
            value={data.question}
            onChange={(e) => setData({ ...data, question: e.target.value })}
            required
            placeholder="e.g. Is the initial consultation free?"
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="faq-answer"
            className="mb-1.5 block text-sm font-medium text-brand-navy-800"
          >
            Answer
          </label>
          <textarea
            id="faq-answer"
            value={data.answer}
            onChange={(e) => setData({ ...data, answer: e.target.value })}
            required
            rows={4}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
          />
        </div>

        <div>
          <label
            htmlFor="faq-order"
            className="mb-1.5 block text-sm font-medium text-brand-navy-800"
          >
            Sort order
          </label>
          <input
            id="faq-order"
            type="number"
            min={0}
            value={data.sort_order}
            onChange={(e) =>
              setData({ ...data, sort_order: Number(e.target.value) || 0 })
            }
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
          />
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="self-start rounded-full bg-brand-purple-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900 disabled:opacity-50"
      >
        {saving ? "Saving..." : isEditing ? "Save changes" : "Add question"}
      </button>
    </form>
  );
}
