export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "Sapin";

export const DONATION_URL = process.env.NEXT_PUBLIC_DONATION_URL?.trim() || "";

export const CREATOR_NAME = process.env.NEXT_PUBLIC_CREATOR_NAME?.trim() || "";

function normalizeEnvUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.NEXT_PUBLIC_VERCEL_URL?.trim()
      ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL.trim()}`
      : "");
  return raw.replace(/\/+$/, "");
}

export function getSiteOrigin(): string {
  const envUrl = normalizeEnvUrl();
  if (envUrl) return envUrl;
  if (typeof window !== "undefined") return window.location.origin;
  return "http://localhost:3000";
}

export function getSiteHost(): string {
  const envUrl = normalizeEnvUrl();
  if (envUrl) return envUrl.replace(/^https?:\/\//, "");
  if (typeof window !== "undefined") return window.location.host;
  return "localhost:3000";
}
