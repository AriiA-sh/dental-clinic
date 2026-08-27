'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Check, X, Trash2, Star } from 'lucide-react';

interface Review {
  id: string;
  patient_name: string;
  rating: number;
  comment: string;
  treatment_type: string;
  is_approved: boolean;
  created_at: string;
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchReviews = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (data) setReviews(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const toggleApproval = async (id: string, currentStatus: boolean) => {
    await supabase
      .from('reviews')
      .update({ is_approved: !currentStatus })
      .eq('id', id);
    
    fetchReviews();
  };

  const deleteReview = async (id: string) => {
    if (!confirm('آیا از حذف این نظر اطمینان دارید؟')) return;
    await supabase.from('reviews').delete().eq('id', id);
    fetchReviews();
  };

  return (
    <div className="p-6 md:p-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-navy-900">مدیریت نظرات بیماران</h1>
        <p className="text-sm text-brand-navy-700 mt-1">تایید، عدم تایید یا حذف نظرات ارسال‌شده از سایت</p>
      </div>

      {loading ? (
        <div className="text-brand-navy-700 text-sm">در حال دریافت...</div>
      ) : (
        <div className="rounded-2xl border border-brand-border bg-white overflow-hidden shadow-sm">
          <table className="w-full text-right text-sm">
            <thead className="border-b border-brand-border bg-brand-surface text-brand-navy-700">
              <tr>
                <th className="p-4">نام بیمار</th>
                <th className="p-4">درمان</th>
                <th className="p-4">امتیاز</th>
                <th className="p-4">متن نظر</th>
                <th className="p-4">وضعیت</th>
                <th className="p-4">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {reviews.map((review) => (
                <tr key={review.id} className="hover:bg-brand-surface/50">
                  <td className="p-4 font-medium text-brand-navy-900">{review.patient_name}</td>
                  <td className="p-4 text-brand-navy-700">{review.treatment_type || '—'}</td>
                  <td className="p-4">
                    <div className="flex text-amber-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="size-4 fill-amber-400" />
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-brand-navy-700 max-w-xs truncate">{review.comment}</td>
                  <td className="p-4">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                      review.is_approved ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {review.is_approved ? 'تایید شده' : 'در انتظار تایید'}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button
                      onClick={() => toggleApproval(review.id, review.is_approved)}
                      className={`p-2 rounded-xl border transition ${
                        review.is_approved 
                          ? 'border-amber-200 text-amber-600 hover:bg-amber-50' 
                          : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                      }`}
                      title={review.is_approved ? 'عدم تایید' : 'تایید نظر'}
                    >
                      {review.is_approved ? <X size={16} /> : <Check size={16} />}
                    </button>
                    <button
                      onClick={() => deleteReview(review.id)}
                      className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 transition"
                      title="حذف"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}