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
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 text-center space-y-3">
        <CheckCircle2 size={40} className="mx-auto text-emerald-600" />
        <h3 className="font-bold text-emerald-900 text-lg">Your review has been submitted</h3>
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
    <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm space-y-5">
      <div className="space-y-1 text-center">
        <h3 className="font-bold text-brand-navy-900 text-lg">Leave a review</h3>
        <p className="text-xs text-brand-navy-700">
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
            className="w-full rounded-xl border border-brand-border bg-brand-surface/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-purple-500 focus:bg-white"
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
            className="w-full rounded-xl border border-brand-border bg-brand-surface/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-purple-500 focus:bg-white"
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
          <div className="flex items-center gap-1" dir="ltr">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`${star} star${star > 1 ? 's' : ''}`}
                aria-pressed={rating === star}
                className="p-0.5 transition-transform hover:scale-110"
              >
                <Star
                  size={22}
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
            className="w-full rounded-xl border border-brand-border bg-brand-surface/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-purple-500 focus:bg-white resize-none"
          />
        </div>

        {errorMsg && (
          <p className="text-xs text-red-600 text-center">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-brand-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <Send size={15} />
          {isSubmitting ? 'Submitting...' : 'Submit review'}
        </button>
      </form>
    </div>
  );
}
