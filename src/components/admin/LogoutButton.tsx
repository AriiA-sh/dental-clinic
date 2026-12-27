"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 rounded-full border border-brand-border px-4 py-2 text-sm font-medium text-brand-navy-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
    >
      <LogOut size={16} />
      Sign out
    </button>
  );
}