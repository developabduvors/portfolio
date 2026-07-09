/* Single source of truth for the canonical URL — set NEXT_PUBLIC_SITE_URL
   on Vercel after deploy; falls back to localhost during development. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
