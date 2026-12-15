/**
 * Canonical site URL. NEXT_PUBLIC_SITE_URL overrides it (e.g. a custom
 * domain later); without the env var we fall back to the production
 * Vercel URL so metadata, sitemap, and robots never point at a
 * placeholder domain.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kyungdae-kdt.vercel.app"
).replace(/\/$/, "");
