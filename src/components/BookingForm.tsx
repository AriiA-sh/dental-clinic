"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";

type FormData = {
  name: string;
  phone: string;
  serviceSlug: string;
  preferredTime: string;
};

const totalSteps = 3;

const isValidPhone = (phone: string) => {
  const trimmed = phone.trim();
  return /^\+?[\d\s-]{8,17}$/.test(trimmed);
};

type ServiceOption = { slug: string; title: string };

export default function BookingForm({
  services,
  initialServiceSlug = "",
}: {
  services: ServiceOption[];
  initialServiceSlug?: string;
}) {
  const validInitialService = services.some(
    (service) => service.slug === initialServiceSlug
  )
    ? initialServiceSlug
    : "";

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    serviceSlug: validInitialService,
    preferredTime: "",
  });

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canGoNext = () => {
    if (submitting) return false;
    if (step === 1) return formData.serviceSlug !== "";
    if (step === 2)
      return formData.name.trim() !== "" && isValidPhone(formData.phone);
    return true;
  };

  const next = async () => {
    if (step < totalSteps) {
      setStep(step + 1);
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          serviceSlug: formData.serviceSlug,
          preferredTime: formData.preferredTime,
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; demo?: boolean; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setSubmitError(
          data?.error ?? "Something went wrong, please try again."
        );
        return;
      }

      setIsDemo(Boolean(data.demo));
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Could not reach the clinic booking service. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const back = () => {
    if (step > 1) setStep(step - 1);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl bg-white p-7 text-center shadow-sm sm:p-10">
        <CheckCircle2 size={48} className="text-brand-purple-600" />
        <h2 className="text-lg font-bold text-brand-navy-900 sm:text-xl">
          Your request has been received
        </h2>
        <p className="max-w-sm text-sm leading-6 text-brand-navy-700 sm:leading-7">
          Our team will call you shortly to confirm the exact appointment time.
        </p>
        {isDemo && (
          <p className="mt-2 rounded-xl bg-brand-surface px-4 py-3 text-xs leading-6 text-brand-navy-700">
            You are viewing the portfolio demo, so this request was not saved
            to a live database.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-8 md:p-10">
      {/* Progress indicator */}
      <div className="mb-6 flex items-center gap-3 sm:mb-8">
        <div className="flex flex-1 items-center gap-2">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i + 1 <= step ? "bg-brand-purple-600" : "bg-brand-border"
              }`}
            />
          ))}
        </div>
        <span className="shrink-0 text-xs font-medium text-brand-navy-700">
          Step {step} of {totalSteps}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22 }}
        >
          {step === 1 && (
            <div>
              <h2 className="mb-1 text-base font-bold text-brand-navy-900 sm:text-lg">
                Which service would you like to book?
              </h2>
              <p className="mb-5 text-sm leading-6 text-brand-navy-700 sm:mb-6">
                Choose the service you need
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-2">
                {services.map((service) => (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => updateField("serviceSlug", service.slug)}
                    className={`flex min-h-[52px] items-center rounded-xl border px-4 py-3 text-start text-sm font-medium leading-snug transition active:scale-[0.99] ${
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
              <h2 className="mb-1 text-base font-bold text-brand-navy-900 sm:text-lg">
                Your contact details
              </h2>
              <p className="mb-5 text-sm leading-6 text-brand-navy-700 sm:mb-6">
                Our team will use this to reach you
              </p>
              <div className="flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-1.5 block text-sm font-medium text-brand-navy-800"
                  >
                    Full name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    autoComplete="name"
                    maxLength={120}
                    className="min-h-12 w-full rounded-xl border border-brand-border px-4 py-3 text-base outline-none focus:border-brand-purple-500 sm:min-h-0 sm:py-2.5 sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-1.5 block text-sm font-medium text-brand-navy-800"
                  >
                    Phone number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+44 7700 900123"
                    maxLength={17}
                    className={`min-h-12 w-full rounded-xl border px-4 py-3 text-base outline-none sm:min-h-0 sm:py-2.5 sm:text-sm ${
                      formData.phone.length > 0 && !isValidPhone(formData.phone)
                        ? "border-red-400 focus:border-red-500"
                        : "border-brand-border focus:border-brand-purple-500"
                    }`}
                  />
                  {formData.phone.length > 0 && !isValidPhone(formData.phone) && (
                    <p className="mt-1.5 text-xs text-red-500">
                      Enter a valid phone number
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="mb-1 text-base font-bold text-brand-navy-900 sm:text-lg">
                Your preferred time
              </h2>
              <p className="mb-5 text-sm leading-6 text-brand-navy-700 sm:mb-6">
                This field is optional — our team will confirm the exact time
                with you
              </p>
              <input
                type="text"
                value={formData.preferredTime}
                onChange={(e) => updateField("preferredTime", e.target.value)}
                maxLength={200}
                placeholder="e.g. Saturday mornings or Mondays"
                aria-label="Preferred time"
                className="min-h-12 w-full rounded-xl border border-brand-border px-4 py-3 text-base outline-none focus:border-brand-purple-500 sm:min-h-0 sm:py-2.5 sm:text-sm"
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      {submitError && (
        <p className="mb-4 mt-4 text-center text-sm text-red-500">
          {submitError}
        </p>
      )}
      <div className="mt-7 flex items-center justify-between gap-3 sm:mt-8">
        <button
          type="button"
          onClick={back}
          disabled={step === 1}
          className="-ml-2 flex min-h-11 items-center gap-1 px-2 text-sm font-medium text-brand-navy-700 disabled:opacity-0"
        >
          <ChevronLeft size={18} />
          Back
        </button>

        <button
          type="button"
          onClick={next}
          disabled={!canGoNext()}
          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900 disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-0 sm:py-2.5"
        >
          {step === totalSteps
            ? submitting
              ? "Submitting..."
              : "Submit request"
            : "Next"}
          {step < totalSteps && <ChevronRight size={18} />}
        </button>
      </div>
    </div>
  );
}
