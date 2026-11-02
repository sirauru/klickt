import { connection } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";
import { getSiteUrl } from "@/lib/getSiteUrl";

const MAX_URLS = 5000;

/*
 * DOCU: Build the sitemap with the homepage and every published page
 * Reads the database on each request, so a new page shows up without a redeploy.
 * A database error returns the homepage only, so the sitemap never fails.
 * @returns {Promise<Array>} - Sitemap entries
 *
 */
export default async function sitemap() {
    await connection();

    const base = getSiteUrl();
    const entries = [
        { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
        { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.3 },
        { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.3 },
        { url: `${base}/support`, changeFrequency: "yearly", priority: 0.3 },
    ];

    try {
        const { data, error } = await createPublicClient()
            .from("profiles")
            .select("username, updated_at")
            .eq("is_published", true)
            .order("updated_at", { ascending: false })
            .limit(MAX_URLS);

        if (error || !data) {
            return entries;
        }

        data.forEach((profile) => {
            entries.push({
                url: `${base}/${profile.username}`,
                lastModified: profile.updated_at,
                changeFrequency: "weekly",
                priority: 0.6,
            });
        });
    } catch (error) {
        return entries;
    }

    return entries;
}