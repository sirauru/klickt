import { getSiteUrl } from "@/lib/getSiteUrl";

export default function robots() {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/dashboard", "/api/", "/auth/", "/login", "/signup"],
        },
        host: getSiteUrl(),
    };
}