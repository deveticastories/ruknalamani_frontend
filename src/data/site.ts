/** The address on the company's Google Maps listing. SITE_URL on the host overrides it. */
export const siteUrl = new URL(
  process.env.SITE_URL || "https://alamanitrading.ae",
).origin;
