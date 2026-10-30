/*
 * DOCU: Get the public base URL of the site
 * Uses NEXT_PUBLIC_SITE_URL when set, then the Vercel production domain, then localhost.
 * @returns {string} - Base URL without a trailing slash
 *
 */
export function getSiteUrl() {
    if (process.env.NEXT_PUBLIC_SITE_URL) {
        return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
    }

    if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
        return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
    }

    return "http://localhost:3000";
}