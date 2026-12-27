let reachabilityCache: {
  url: string;
  reachable: boolean;
  checkedAt: number;
} | null = null;

const REACHABILITY_TTL_MS = 60_000;

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      key &&
      /^https?:\/\//i.test(url) &&
      !url.includes("your-project") &&
      !key.includes("your-anon-key")
  );
}

export function getAdminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | null | undefined): boolean {
  const allowlist = getAdminEmails();
  if (allowlist.length === 0) return true;
  return Boolean(email && allowlist.includes(email.toLowerCase()));
}

/**
 * Checks whether the configured Supabase project actually responds. The
 * result is cached per server instance so pages can safely fall back to the
 * built-in demo content without paying a network timeout on every request.
 */
export async function isSupabaseReachable(): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/+$/, "");
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  if (
    reachabilityCache &&
    reachabilityCache.url === url &&
    Date.now() - reachabilityCache.checkedAt < REACHABILITY_TTL_MS
  ) {
    return reachabilityCache.reachable;
  }

  let reachable = false;
  try {
    const response = await fetch(`${url}/auth/v1/health`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
      next: { revalidate: 30 },
      signal: AbortSignal.timeout(2500),
    });
    reachable = response.ok;
  } catch {
    reachable = false;
  }

  reachabilityCache = { url, reachable, checkedAt: Date.now() };
  return reachable;
}
