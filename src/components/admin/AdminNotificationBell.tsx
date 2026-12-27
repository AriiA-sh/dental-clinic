'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Bell, ChevronRight, CheckCircle2, CalendarCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface BookingItem {
  id: string;
  name?: string;
  patient_name?: string;
  service_slug?: string;
  service_type?: string;
  phone?: string;
  status?: string;
  created_at: string;
}

export default function AdminNotificationBell({
  initialBookings = [],
}: {
  initialBookings: BookingItem[];
}) {
  const [bookings, setBookings] = useState<BookingItem[]>(initialBookings);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<{ name: string } | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const bookingsRef = useRef<BookingItem[]>(initialBookings);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateBookings = useCallback(
    (updater: (prev: BookingItem[]) => BookingItem[]) => {
      setBookings((prev) => {
        const next = updater(prev);
        bookingsRef.current = next;
        return next;
      });
    },
    []
  );

  const triggerNotification = useCallback((name: string) => {
    setToast({ name });

    if (typeof window !== 'undefined') {
      const audio = new Audio('/sound/notification-951.wav');
      audio.play().catch(() => {
        // Browsers may block audio until the user has interacted with the page.
      });

      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('New booking awaiting review', {
          body: `A new booking from ${name} is waiting for review.`,
          icon: '/images/icons/tooth.png',
        });
      }
    }

    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 6000);
  }, []);

  // Real-time updates from the bookings table (requires Supabase Realtime).
  useEffect(() => {
    const supabase = createClient();

    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'default'
    ) {
      void Notification.requestPermission();
    }

    const channel = supabase
      .channel('realtime-bookings')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'bookings' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newBooking = payload.new as BookingItem;
            if (newBooking.status !== 'pending') return;

            const exists = bookingsRef.current.some(
              (booking) => booking.id === newBooking.id
            );
            updateBookings((prev) => [
              newBooking,
              ...prev.filter((booking) => booking.id !== newBooking.id),
            ]);
            if (!exists) {
              triggerNotification(
                newBooking.name || newBooking.patient_name || 'New patient'
              );
            }
          } else if (payload.eventType === 'UPDATE') {
            const updatedBooking = payload.new as BookingItem;

            if (updatedBooking.status === 'pending') {
              const exists = bookingsRef.current.some(
                (booking) => booking.id === updatedBooking.id
              );
              updateBookings((prev) =>
                exists
                  ? prev.map((booking) =>
                      booking.id === updatedBooking.id
                        ? updatedBooking
                        : booking
                    )
                  : [updatedBooking, ...prev]
              );
              if (!exists) {
                triggerNotification(
                  updatedBooking.name ||
                    updatedBooking.patient_name ||
                    'New patient'
                );
              }
            } else {
              updateBookings((prev) =>
                prev.filter((booking) => booking.id !== updatedBooking.id)
              );
            }
          } else if (payload.eventType === 'DELETE') {
            const oldBooking = payload.old as { id?: string };
            if (oldBooking.id) {
              updateBookings((prev) =>
                prev.filter((booking) => booking.id !== oldBooking.id)
              );
            }
          }
        }
      )
      .subscribe();

    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
      supabase.removeChannel(channel);
    };
  }, [triggerNotification, updateBookings]);

  // Immediate updates from the bookings table on the same page.
  useEffect(() => {
    const handleLocalUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<BookingItem>;
      const updatedBooking = customEvent.detail;

      if (updatedBooking.status === 'pending') {
        updateBookings((prev) => {
          const exists = prev.some((booking) => booking.id === updatedBooking.id);
          return exists
            ? prev.map((booking) =>
                booking.id === updatedBooking.id ? updatedBooking : booking
              )
            : [updatedBooking, ...prev];
        });
      } else {
        updateBookings((prev) =>
          prev.filter((booking) => booking.id !== updatedBooking.id)
        );
      }
    };

    window.addEventListener('booking-status-changed', handleLocalUpdate);
    return () =>
      window.removeEventListener('booking-status-changed', handleLocalUpdate);
  }, [updateBookings]);

  // Close the dropdown when clicking outside of it.
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  const count = bookings.length;

  return (
    <>
      {/* Incoming booking popup */}
      {toast && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3 rounded-2xl border border-brand-purple-500/30 bg-white p-4 shadow-2xl">
          <div className="flex size-10 items-center justify-center rounded-xl bg-brand-purple-100 text-brand-purple-600">
            <CalendarCheck size={20} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-brand-navy-900">
              Booking awaiting review!
            </h4>
            <p className="text-xs text-brand-navy-700">Patient: {toast.name}</p>
          </div>
        </div>
      )}

      {/* Interactive bell and dropdown menu */}
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="relative flex size-10 items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-brand-navy-700 transition hover:bg-white hover:text-brand-purple-600 focus:outline-none"
          aria-label="Notifications"
          aria-expanded={isOpen}
        >
          <Bell size={19} />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-rose-500 text-[11px] font-bold text-white shadow-sm">
              {count > 9 ? '+9' : count}
            </span>
          )}
        </button>

        {isOpen && (
          <div className="absolute right-0 z-50 mt-3 w-80 rounded-2xl border border-brand-border bg-white p-3 shadow-2xl">
            <div className="flex items-center justify-between border-b border-brand-border px-2 pb-2.5">
              <h4 className="flex items-center gap-1.5 text-sm font-bold text-brand-navy-900">
                <Bell size={16} className="text-brand-purple-600" />
                New bookings
              </h4>
              <span className="rounded-full bg-brand-surface px-2 py-0.5 text-[11px] font-medium text-brand-navy-700">
                {count} awaiting review
              </span>
            </div>

            <div className="max-h-72 space-y-1 divide-y divide-brand-border/40 overflow-y-auto py-2">
              {count === 0 ? (
                <div className="space-y-1 py-8 text-center text-xs text-brand-navy-700">
                  <CheckCircle2
                    size={24}
                    className="mx-auto text-emerald-500 opacity-80"
                  />
                  <p className="font-medium">No bookings waiting</p>
                </div>
              ) : (
                bookings.map((item) => (
                  <Link
                    key={item.id}
                    href="/admin/bookings"
                    onClick={() => setIsOpen(false)}
                    className="group flex items-center justify-between rounded-xl p-2.5 transition hover:bg-brand-surface"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-brand-navy-900">
                        {item.name || item.patient_name || 'New patient'}
                      </p>
                      <div className="flex items-center gap-2 text-[11px] text-brand-navy-700">
                        <span>
                          {item.service_slug || item.service_type || 'General service'}
                        </span>
                        <span>•</span>
                        <span>
                          {new Date(item.created_at).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>
                    <ChevronRight
                      size={16}
                      className="text-brand-navy-700 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                ))
              )}
            </div>

            <div className="border-t border-brand-border pt-2 text-center">
              <Link
                href="/admin/bookings"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1 py-1 text-xs font-bold text-brand-purple-600 hover:text-brand-purple-700"
              >
                Manage all bookings
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
