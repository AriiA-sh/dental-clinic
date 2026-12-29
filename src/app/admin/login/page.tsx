import Link from "next/link";
import Image from "next/image";
import { LockKeyhole } from "lucide-react";
import { isSupabaseReachable } from "@/lib/supabase/status";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = {
  title: "Admin sign in | Bright Smile Dental Clinic",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ error }, online] = await Promise.all([
    searchParams,
    isSupabaseReachable(),
  ]);

  if (!online) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-surface px-4">
        <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-brand-purple-600 bg-gradient-to-br from-brand-purple-600 to-brand-navy-900 p-8 shadow-lg">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-white/10 blur-2xl"
          />

          <div className="relative mb-6 flex items-center gap-3">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
              <Image
                src="/images/icons/tooth.png"
                alt="Tooth icon"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Admin panel</h1>
              <p className="text-sm text-white/75">
                Bright Smile Dental Clinic
              </p>
            </div>
          </div>

          <div className="relative space-y-4 text-sm leading-7 text-white/80">
            <p className="flex items-start gap-2 font-medium text-white">
              <LockKeyhole size={18} className="mt-1 shrink-0" />
              The live admin panel is not connected in this preview.
            </p>
            <p>
              The public website is running on built-in sample content so it
              stays fully browsable without a database. Connect a Supabase
              project and set the environment variables described in the
              README to enable staff sign-in, bookings, reviews and content
              management.
            </p>
          </div>

          <Link
            href="/"
            className="relative mt-8 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-navy-900 transition hover:bg-white/90"
          >
            Back to the website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <LoginForm
      notice={
        error === "forbidden"
          ? "This account is not allowed to access the admin panel. Add its email to ADMIN_EMAILS or sign in with an admin account."
          : undefined
      }
    />
  );
}
