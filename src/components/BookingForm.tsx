"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type FormData = {
  name: string;
  phone: string;
  serviceSlug: string;
  preferredTime: string;
};

const totalSteps = 3;

const isValidPhone = (phone: string) => {
  const trimmed = phone.trim();
  return /^(0|۰)(9|۹)([\d۰-۹]{9})$/.test(trimmed);
};

type ServiceOption = { slug: string; title: string };

export default function BookingForm({
  services,
}: {
  services: ServiceOption[];
}) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    serviceSlug: "",
    preferredTime: "",
  });

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canGoNext = () => {
    if (step === 1) return formData.serviceSlug !== "";
    if (step === 2)
        return formData.name.trim() !== "" && isValidPhone(formData.phone);
    return true;
};

const [submitting, setSubmitting] = useState(false);
const [submitError, setSubmitError] = useState("");

const next = async () => {
  if (step < totalSteps) {
    setStep(step + 1);
    return;
  }

  setSubmitting(true);
  setSubmitError("");

  const supabase = createClient();
  const { error } = await supabase.from("bookings").insert({
    name: formData.name,
    phone: formData.phone,
    service_slug: formData.serviceSlug,
    preferred_time: formData.preferredTime || null,
  });

  setSubmitting(false);

  if (error) {
    setSubmitError("خطایی پیش آمد، لطفاً دوباره تلاش کنید.");
    return;
  }

  setSubmitted(true);
};

  const back = () => {
    if (step > 1) setStep(step - 1);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl bg-white p-10 text-center shadow-sm">
        <CheckCircle2 size={48} className="text-brand-purple-600" />
        <h2 className="text-xl font-bold text-brand-navy-900">
          درخواست شما ثبت شد
        </h2>
        <p className="max-w-sm text-sm leading-7 text-brand-navy-700">
          تیم کلینیک به‌زودی با شما تماس می‌گیرد تا زمان دقیق نوبت را هماهنگ کند.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm md:p-10">
      {/* نشانگر پیشرفت */}
      <div className="mb-8 flex items-center gap-2">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i + 1 <= step ? "bg-brand-purple-600" : "bg-brand-border"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.25 }}
        >
          {step === 1 && (
            <div>
              <h2 className="mb-1 text-lg font-bold text-brand-navy-900">
                برای کدام خدمت نوبت می‌خواهید؟
              </h2>
              <p className="mb-6 text-sm text-brand-navy-700">
                خدمت مورد نظر خود را انتخاب کنید
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {services.map((service) => (
                  <button
                    key={service.slug}
                    onClick={() => updateField("serviceSlug", service.slug)}
                    className={`rounded-xl border px-4 py-3 text-right text-sm font-medium transition ${
                      formData.serviceSlug === service.slug
                        ? "border-brand-purple-600 bg-brand-purple-100 text-brand-purple-700"
                        : "border-brand-border text-brand-navy-800 hover:border-brand-purple-500"
                    }`}
                  >
                    {service.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="mb-1 text-lg font-bold text-brand-navy-900">
                اطلاعات تماس شما
              </h2>
              <p className="mb-6 text-sm text-brand-navy-700">
                تیم کلینیک از این طریق با شما تماس می‌گیرد
              </p>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
                    نام و نام خانوادگی
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder=" "
                    className="w-full rounded-xl border border-brand-border px-4 py-3 text-sm outline-none focus:border-brand-purple-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
                    شماره تماس
                  </label>
                  <input
                        type="tel"
                        inputMode="numeric"
                        value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        maxLength={11}
                        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${
                        formData.phone.length > 0 && !isValidPhone(formData.phone)
                            ? "border-red-400 focus:border-red-500"
                            : "border-brand-border focus:border-brand-purple-500"
                        }`}
                    />

                        {formData.phone.length > 0 && !isValidPhone(formData.phone) && (
                           <p className="mt-1.5 text-xs text-red-500">
                            شماره تماس باید ۱۱ رقم باشد
                            </p>
                        )}

                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="mb-1 text-lg font-bold text-brand-navy-900">
                زمان پیشنهادی شما
              </h2>
              <p className="mb-6 text-sm text-brand-navy-700">
                این فیلد اختیاری است، تیم ما زمان دقیق را با شما هماهنگ می‌کند
              </p>
              <input
                type="text"
                value={formData.preferredTime}
                onChange={(e) => updateField("preferredTime", e.target.value)}
                placeholder="مثلاً: صبح‌های شنبه یا دوشنبه"
                className="w-full rounded-xl border border-brand-border px-4 py-3 text-sm outline-none focus:border-brand-purple-500"
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* دکمه‌های ناوبری */}
      {submitError && (
        <p className="mb-4 text-center text-sm text-red-500">{submitError}</p>
      )}
      <div className="mt-8 flex items-center justify-between">
        <button
          onClick={back}
          disabled={step === 1}
          className="flex items-center gap-1 text-sm font-medium text-brand-navy-700 disabled:opacity-0"
        >
          <ChevronRight size={18} />
          قبلی
        </button>

        <button
          onClick={next}
          disabled={!canGoNext()}
          className="flex items-center gap-2 rounded-full bg-brand-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
        {step === totalSteps
            ? submitting
              ? "در حال ثبت..."
              : "ثبت درخواست"
            : "مرحله بعد"}
          {step < totalSteps && <ChevronLeft size={18} />}
        </button>
      </div>
    </div>
  );
}