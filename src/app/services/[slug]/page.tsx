import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock, ArrowLeft } from "lucide-react";
import { createStaticClient } from "@/lib/supabase/static";
import { createClient } from "@/lib/supabase/server";

export async function generateStaticParams() {
  const supabase = createStaticClient();
  const { data: services } = await supabase.from("services").select("slug");
  return (services ?? []).map((service) => ({ slug: service.slug }));
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: service } = await supabase
    .from("services")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!service) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Link
        href="/services"
        className="mb-6 flex items-center gap-1 text-sm text-brand-navy-700 hover:text-brand-purple-600"
      >
        <ArrowLeft size={16} className="rotate-180" />
        بازگشت به همه خدمات
      </Link>

      <h1 className="mb-4 text-3xl font-bold text-brand-navy-900">
        {service.title}
      </h1>

      <div className="mb-8 flex items-center gap-2 text-sm text-brand-navy-700">
        <Clock size={16} />
        مدت‌زمان تقریبی: {service.duration}
      </div>

      <p className="mb-10 text-base leading-8 text-brand-navy-800">
        {service.full_description}
      </p>

      <h2 className="mb-4 text-xl font-bold text-brand-navy-900">مزایا</h2>
      <ul className="mb-10 flex flex-col gap-3">
        {service.benefits.map((benefit: string) => (
          <li key={benefit} className="flex items-start gap-2 text-brand-navy-800">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-purple-600" />
            {benefit}
          </li>
        ))}
      </ul>

      <h2 className="mb-4 text-xl font-bold text-brand-navy-900">مراحل درمان</h2>
      <ol className="mb-10 flex flex-col gap-4">
        {service.steps.map((step: { title: string; description: string }, i: number) => (
          <li key={step.title} className="flex gap-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-purple-100 text-sm font-bold text-brand-purple-600">
              {i + 1}
            </span>
            <div>
              <div className="font-medium text-brand-navy-900">{step.title}</div>
              <div className="text-sm text-brand-navy-700">{step.description}</div>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="mb-4 text-xl font-bold text-brand-navy-900">سوالات متداول</h2>
      <div className="flex flex-col gap-4">
        {service.faqs.map((faq: { question: string; answer: string }) => (
          <div key={faq.question} className="rounded-xl border border-brand-border p-4">
            <div className="mb-1 font-medium text-brand-navy-900">{faq.question}</div>
            <div className="text-sm leading-7 text-brand-navy-700">{faq.answer}</div>
          </div>
        ))}
      </div>

      <Link
        href="/booking"
        className="mt-10 flex w-full items-center justify-center rounded-full bg-brand-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900"
      >
        رزرو نوبت برای این خدمت
      </Link>
    </div>
  );
}