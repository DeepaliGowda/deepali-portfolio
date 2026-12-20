/**
 * Canonical site origin. Set NEXT_PUBLIC_SITE_URL in Vercel (e.g. https://your-domain.com).
 * Falls back to Vercel's production URL, then localhost for development.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const siteTitle = "Deepali M V | React Native & Frontend Developer";
export const siteDescription =
  "Deepali M V is a React Native and Frontend Developer specializing in cross-platform mobile applications, React.js, Next.js, TypeScript and scalable digital experiences.";
