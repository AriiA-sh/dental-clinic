'use client';

import { useState } from 'react';
import { Star, Send, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

// لیست خدمات کلینیک
const SERVICES_LIST = [
  'کامپوزیت زیبایی',
  'ایمپلنت دندان',
  'لمینت سرامیکی',
  'ارتودنسی',
  'جرم‌گیری و بلیچینگ',
  'عصب‌کشی و ترمیمی',
  'دندانپزشکی کودکان',
  'چکاپ و خدمات عمومی',
];

export default function SubmitReviewForm() {
  const [patientName, setPatientName] = useState('');
  const [treatmentType, setTreatmentType] = useState(SERVICES_LIST[0]); // اولین خدمت به صورت پیش‌فرض
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !comment.trim()) {
      setErrorMsg('لطفاً تمام فیلدها را پر کنید.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    const supabase = createClient();
    const { error } = await supabase.from('reviews').insert([
      {
        patient_name: patientName.trim(),
        treatment_type: treatmentType,
        rating,
        comment: comment.trim(),
        is_approved: false, // نیازمند تایید ادمن
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      setErrorMsg('خطایی در ثبت نظر رخ داد. لطفاً دوباره تلاش کنید.');
    } else {
      setIsSubmitted(true);
      setPatientName('');
      setComment('');
      setRating(5);
    }
  };

  if (isSubmitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 text-center space-y-3">
        <CheckCircle2 size={40} className="mx-auto text-emerald-600" />
        <h3 className="font-bold text-emerald-900 text-lg">نظر شما با موفقیت ثبت شد</h3>
        <p className="text-xs text-emerald-700 leading-relaxed">
          با تشکر از دیدگاه شما! نظر شما پس از بررسی توسط تیم پشتیبانی در سایت قرار خواهد گرفت.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-900 pt-2"
        >
          ثبت نظر جدید
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm space-y-5">
      <div className="space-y-1 text-center">
        <h3 className="font-bold text-brand-navy-900 text-lg">ثبت نظر و تجربه شما</h3>
        <p className="text-xs text-brand-navy-700">
          نظر شما به ما در ارتقای کیفیت خدمات کمک می‌کند
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* نام مراجعه‌کننده */}
        <div>
          <label className="block text-xs font-medium text-brand-navy-900 mb-1.5">
            نام و نام خانوادگی
          </label>
          <input
            type="text"
            required
            placeholder="مثال: علی محمدی"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="w-full rounded-xl border border-brand-border bg-brand-surface/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-purple-500 focus:bg-white"
          />
        </div>

        {/* نوع خدمت (انتخاب از لیست) */}
        <div>
          <label className="block text-xs font-medium text-brand-navy-900 mb-1.5">
            دلیل مراجعه
          </label>
          <select
            value={treatmentType}
            onChange={(e) => setTreatmentType(e.target.value)}
            className="w-full rounded-xl border border-brand-border bg-brand-surface/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-purple-500 focus:bg-white text-brand-navy-900 cursor-pointer"
          >
            {SERVICES_LIST.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        {/* امتیاز ستاره‌ای */}
        <div>
          <label className="block text-xs font-medium text-brand-navy-900 mb-1.5">
            امتیاز شما به خدمات
          </label>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="p-1 transition-transform active:scale-95"
              >
                <Star
                  size={22}
                  className={`${
                    star <= (hoverRating || rating)
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-gray-300'
                  } transition-colors`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* متن نظر */}
        <div>
          <label className="block text-xs font-medium text-brand-navy-900 mb-1.5">
            متن نظر شما
          </label>
          <textarea
            required
            rows={3}
            placeholder="تجربه خود از برخورد پرسنل، کیفیت درمان و فضای کلینیک را بنویسید..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full rounded-xl border border-brand-border bg-brand-surface/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-purple-500 focus:bg-white resize-none"
          />
        </div>

        {errorMsg && (
          <p className="text-xs text-rose-600 bg-rose-50 p-2.5 rounded-lg border border-rose-200">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-purple-600 py-2.5 text-sm font-medium text-white transition hover:bg-brand-purple-500 disabled:opacity-50"
        >
          {isSubmitting ? (
            'در حال ارسال...'
          ) : (
            <>
              <Send size={16} />
              ثبت نظر
            </>
          )}
        </button>
      </form>
    </div>
  );
}