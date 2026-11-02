import { getSiteUrl } from "@/lib/getSiteUrl";

export default function robots() {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/dashboard", "/api/", "/auth/", "/files/", "/login", "/signup"],
        },
        sitemap: `${getSiteUrl()}/sitemap.xml`,
        host: getSiteUrl(),
    };
}