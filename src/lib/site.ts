function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) {
    return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
export const siteName = "Bright Smile Dental Clinic";
export const siteDescription =
  "Bright Smile Dental Clinic offers implants, orthodontics, root canal treatment and pediatric dentistry. Your partner for a healthy smile. First consultation free.";

export function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
