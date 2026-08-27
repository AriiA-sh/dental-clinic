"use client";

import { useState } from "react";
import { Phone, Clock } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Booking = {
  id: string;
  name: string;
  phone: string;
  service_slug: string;
  preferred_time: string | null;
  status: string;
  created_at: string;
};

const statusOptions = [
  { value: "pending", label: "در انتظار بررسی", color: "bg-amber-100 text-amber-700" },
  { value: "contacted", label: "تماس گرفته شد", color: "bg-blue-100 text-blue-700" },
  { value: "confirmed", label: "نهایی شد", color: "bg-green-100 text-green-700" },
];

export default function BookingsTable({
  initialBookings,
}: {
  initialBookings: Booking[];
}) {
  const [bookings, setBookings] = useState(initialBookings);

  const updateStatus = async (id: string, newStatus: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );

    const supabase = createClient();
    await supabase.from("bookings").update({ status: newStatus }).eq("id", id);
  };

  if (bookings.length === 0) {
    return (
      <p className="rounded-2xl border border-brand-border bg-white p-8 text-center text-brand-navy-700">
        هنوز درخواست نوبتی ثبت نشده است.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {bookings.map((booking) => {
        const statusInfo =
          statusOptions.find((s) => s.value === booking.status) ??
          statusOptions[0];

        return (
          <div
            key={booking.id}
            className="flex flex-col gap-3 rounded-2xl border border-brand-border bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex-1">
              <div className="mb-1 flex items-center gap-2">
                <span className="font-bold text-brand-navy-900">
                  {booking.name}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusInfo.color}`}
                >
                  {statusInfo.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-brand-navy-700">
                <a
                  href={`tel:${booking.phone}`}
                  className="flex items-center gap-1.5 hover:text-brand-purple-600"
                  dir="ltr"
                >
                  <Phone size={14} />
                  {booking.phone}
                </a>
                <span>خدمت: {booking.service_slug}</span>
                {booking.preferred_time && (
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} />
                    {booking.preferred_time}
                  </span>
                )}
              </div>
            </div>

            <select
              value={booking.status}
              onChange={(e) => updateStatus(booking.id, e.target.value)}
              className="rounded-xl border border-brand-border px-3 py-2 text-sm outline-none focus:border-brand-purple-500"
            >
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        );
      })}
    </div>
  );
}