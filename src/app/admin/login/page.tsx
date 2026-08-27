"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, Mail , Eye, EyeOff} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import Image from "next/image";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (signInError) {
      setError("ایمیل یا رمز عبور اشتباه است.");
      return;
    }

    router.push("/admin/dashboard");
    router.refresh();
  };

      return (
        <div className="flex min-h-screen items-center justify-center bg-brand-surface px-4">
          <div className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-gradient-to-br from-brand-purple-600 to-brand-navy-900 p-8 shadow-lg">
            {/* شکل‌های محو تزئینی */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-white/10 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 size-40 rounded-full bg-white/10 blur-2xl"
            />

            {/* هدر: آیکون و متن کنار هم */}
            <div className="relative mb-8 flex items-center gap-3">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                <Image
                  src="/images/icons/tooth.png"
                  alt="آیکون دندان"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">پنل مدیریت</h1>
                <p className="text-sm text-white/75">کلینیک دندان‌پزشکی</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="relative flex flex-col gap-4">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-white/85">
                  <Mail size={16} />
                  ایمیل
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  dir="ltr"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none backdrop-blur placeholder:text-white/40 focus:border-white/50"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-white/85">
                  <LockKeyhole size={16} />
                  رمز عبور
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    dir="ltr"
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none backdrop-blur placeholder:text-white/40 focus:border-white/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 transition hover:text-white"
                    aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && <p className="text-sm text-red-200">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-navy-900 transition hover:bg-white/90 disabled:opacity-50"
              >
                {loading ? "در حال ورود..." : "ورود"}
              </button>
            </form>
          </div>
        </div>
      );
    }