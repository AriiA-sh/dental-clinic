"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Step = { title: string; description: string };
type Faq = { question: string; answer: string };

type ServiceFormData = {
  id?: string;
  slug: string;
  title: string;
  short_description: string;
  full_description: string;
  benefits: string[];
  steps: Step[];
  duration: string;
  faqs: Faq[];
};

const emptyService: ServiceFormData = {
  slug: "",
  title: "",
  short_description: "",
  full_description: "",
  benefits: [""],
  steps: [{ title: "", description: "" }],
  duration: "",
  faqs: [{ question: "", answer: "" }],
};

export default function ServiceForm({
  initialData,
}: {
  initialData?: ServiceFormData;
}) {
  const router = useRouter();
  const [data, setData] = useState<ServiceFormData>(
    initialData ?? emptyService
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isEditing = !!initialData?.id;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const supabase = createClient();
    const payload = {
      slug: data.slug,
      title: data.title,
      short_description: data.short_description,
      full_description: data.full_description,
      benefits: data.benefits.filter((b) => b.trim() !== ""),
      steps: data.steps.filter((s) => s.title.trim() !== ""),
      duration: data.duration,
      faqs: data.faqs.filter((f) => f.question.trim() !== ""),
    };

    const result = isEditing
      ? await supabase.from("services").update(payload).eq("id", data.id)
      : await supabase.from("services").insert(payload);

    setSaving(false);

    if (result.error) {
      setError("Something went wrong: " + result.error.message);
      return;
    }

    router.push("/admin/services");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Basic information */}
      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">Basic information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
              Service title
            </label>
            <input
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              required
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
              Slug — English only
            </label>
            <input
              value={data.slug}
              onChange={(e) => setData({ ...data, slug: e.target.value })}
              required
              dir="ltr"
              placeholder="implant"
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
            Short description
          </label>
          <input
            value={data.short_description}
            onChange={(e) =>
              setData({ ...data, short_description: e.target.value })
            }
            required
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
          />
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
            Full description
          </label>
          <textarea
            value={data.full_description}
            onChange={(e) =>
              setData({ ...data, full_description: e.target.value })
            }
            required
            rows={4}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
          />
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
            Approximate duration
          </label>
          <input
            value={data.duration}
            onChange={(e) => setData({ ...data, duration: e.target.value })}
            placeholder="e.g. 3 to 6 months"
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
          />
        </div>
      </div>

      {/* Benefits */}
      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">Benefits</h2>
        <div className="flex flex-col gap-2">
          {data.benefits.map((benefit, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={benefit}
                onChange={(e) => {
                  const updated = [...data.benefits];
                  updated[i] = e.target.value;
                  setData({ ...data, benefits: updated });
                }}
                className="flex-1 rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
              />
              <button
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    benefits: data.benefits.filter((_, idx) => idx !== i),
                  })
                }
                className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand-border text-brand-navy-700 hover:border-red-400 hover:text-red-500"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setData({ ...data, benefits: [...data.benefits, ""] })
            }
            className="flex items-center gap-1.5 self-start text-sm font-medium text-brand-purple-600 hover:underline"
          >
            <Plus size={16} />
            Add benefit
          </button>
        </div>
      </div>

      {/* Treatment steps */}
      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">Treatment steps</h2>
        <div className="flex flex-col gap-4">
          {data.steps.map((step, i) => (
            <div
              key={i}
              className="flex flex-col gap-2 rounded-xl border border-brand-border p-4"
            >
              <div className="flex gap-2">
                <input
                  value={step.title}
                  onChange={(e) => {
                    const updated = [...data.steps];
                    updated[i] = { ...updated[i], title: e.target.value };
                    setData({ ...data, steps: updated });
                  }}
                  placeholder="Step title"
                  className="flex-1 rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
                />
                <button
                  type="button"
                  onClick={() =>
                    setData({
                      ...data,
                      steps: data.steps.filter((_, idx) => idx !== i),
                    })
                  }
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand-border text-brand-navy-700 hover:border-red-400 hover:text-red-500"
                >
                  <X size={16} />
                </button>
              </div>
              <input
                value={step.description}
                onChange={(e) => {
                  const updated = [...data.steps];
                  updated[i] = { ...updated[i], description: e.target.value };
                  setData({ ...data, steps: updated });
                }}
                placeholder="Step description"
                className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setData({
                ...data,
                steps: [...data.steps, { title: "", description: "" }],
              })
            }
            className="flex items-center gap-1.5 self-start text-sm font-medium text-brand-purple-600 hover:underline"
          >
            <Plus size={16} />
            Add step
          </button>
        </div>
      </div>

      {/* Service-specific FAQs */}
      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">
          Service FAQs
        </h2>
        <div className="flex flex-col gap-4">
          {data.faqs.map((faq, i) => (
            <div
              key={i}
              className="flex flex-col gap-2 rounded-xl border border-brand-border p-4"
            >
              <div className="flex gap-2">
                <input
                  value={faq.question}
                  onChange={(e) => {
                    const updated = [...data.faqs];
                    updated[i] = { ...updated[i], question: e.target.value };
                    setData({ ...data, faqs: updated });
                  }}
                  placeholder="Question"
                  className="flex-1 rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
                />
                <button
                  type="button"
                  onClick={() =>
                    setData({
                      ...data,
                      faqs: data.faqs.filter((_, idx) => idx !== i),
                    })
                  }
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand-border text-brand-navy-700 hover:border-red-400 hover:text-red-500"
                >
                  <X size={16} />
                </button>
              </div>
              <input
                value={faq.answer}
                onChange={(e) => {
                  const updated = [...data.faqs];
                  updated[i] = { ...updated[i], answer: e.target.value };
                  setData({ ...data, faqs: updated });
                }}
                placeholder="Answer"
                className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setData({
                ...data,
                faqs: [...data.faqs, { question: "", answer: "" }],
              })
            }
            className="flex items-center gap-1.5 self-start text-sm font-medium text-brand-purple-600 hover:underline"
          >
            <Plus size={16} />
            Add question
          </button>
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="self-start rounded-full bg-brand-purple-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900 disabled:opacity-50"
      >
        {saving ? "Saving..." : isEditing ? "Save changes" : "Add service"}
      </button>
    </form>
  );
}