'use client';

import { useState } from 'react';
import { Star, Send, CheckCircle2 } from 'lucide-react';

// Clinic services
const SERVICES_LIST = [
  'Composite bonding',
  'Dental implants',
  'Ceramic veneers',
  'Orthodontics',
  'Teeth cleaning & whitening',
  'Root canal & restorative care',
  'Pediatric dentistry',
  'Checkups & general dentistry',
];

export default function SubmitReviewForm() {
  const [patientName, setPatientName] = useState('');
  const [treatmentType, setTreatmentType] = useState(SERVICES_LIST[0]); // First service as default
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !comment.trim()) {
      setErrorMsg('Please fill in all fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: patientName.trim(),
          treatmentType,
          rating,
          comment: comment.trim(),
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; demo?: boolean; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setErrorMsg(
          data?.error ??
            'Something went wrong while submitting your review. Please try again.'
        );
        return;
      }

      setIsDemo(Boolean(data.demo));
      setIsSubmitted(true);
      setPatientName('');
      setComment('');
      setRating(5);
    } catch {
      setErrorMsg(
        'Could not reach the review service. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 text-center sm:p-6">
        <CheckCircle2 size={40} className="mx-auto text-emerald-600" />
        <h3 className="text-lg font-bold text-emerald-900">Your review has been submitted</h3>
        <p className="text-xs text-emerald-700 leading-relaxed">
          Thank you for your feedback! Your review will appear on the site once
          our team has approved it.
        </p>
        {isDemo && (
          <p className="rounded-xl bg-white/70 px-4 py-3 text-xs leading-6 text-emerald-800">
            You are viewing the portfolio demo, so this review was not saved to
            a live database.
          </p>
        )}
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-900 pt-2"
        >
          Write another review
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 rounded-2xl border border-brand-border bg-white p-5 shadow-sm sm:p-6">
      <div className="space-y-1 text-center">
        <h3 className="text-base font-bold text-brand-navy-900 sm:text-lg">Leave a review</h3>
        <p className="text-xs leading-5 text-brand-navy-700">
          Your feedback helps us improve the quality of our care
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Patient name */}
        <div>
          <label className="block text-xs font-medium text-brand-navy-900 mb-1.5">
            Full name
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Sarah Johnson"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            maxLength={120}
            className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-surface/40 px-3.5 py-3 text-base outline-none transition focus:border-brand-purple-500 focus:bg-white sm:min-h-0 sm:py-2.5 sm:text-sm"
          />
        </div>

        {/* Service type (choose from the list) */}
        <div>
          <label className="block text-xs font-medium text-brand-navy-900 mb-1.5">
            Treatment received
          </label>
          <select
            value={treatmentType}
            onChange={(e) => setTreatmentType(e.target.value)}
            className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-surface/40 px-3.5 py-3 text-base outline-none transition focus:border-brand-purple-500 focus:bg-white sm:min-h-0 sm:py-2.5 sm:text-sm"
          >
            {SERVICES_LIST.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        {/* Star rating */}
        <div>
          <span className="block text-xs font-medium text-brand-navy-900 mb-1.5">
            Your rating
          </span>
          <div className="-ml-2 flex items-center gap-0.5" dir="ltr">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`${star} star${star > 1 ? 's' : ''}`}
                aria-pressed={rating === star}
                className="flex size-11 items-center justify-center rounded-full transition-transform active:scale-95 sm:size-9"
              >
                <Star
                  size={24}
                  className={`${
                    star <= (hoverRating || rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-brand-border'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div>
          <label className="block text-xs font-medium text-brand-navy-900 mb-1.5">
            Your review
          </label>
          <textarea
            required
            rows={3}
            maxLength={2000}
            placeholder="Tell us about your experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full resize-none rounded-xl border border-brand-border bg-brand-surface/40 px-3.5 py-3 text-base outline-none transition focus:border-brand-purple-500 focus:bg-white sm:py-2.5 sm:text-sm"
          />
        </div>

        {errorMsg && (
          <p className="text-xs text-red-600 text-center">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900 disabled:opacity-50"
        >
          <Send size={15} />
          {isSubmitting ? 'Submitting...' : 'Submit review'}
        </button>
      </form>
    </div>
  );
}
