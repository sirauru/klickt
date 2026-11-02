import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import PublicPage from "@/components/public/PublicPage";
import { SITE_NAME } from "@/data/siteData";
import JsonLd from "@/components/seo/JsonLd";
import { getPublicPage } from "@/lib/getPublicPage";
import { getSiteUrl } from "@/lib/getSiteUrl";

const USERNAME_PATTERN = /^[a-z0-9-]{3,30}$/;
const NOT_FOUND_METADATA = { title: `Page not found · ${SITE_NAME}`, robots: { index: false } };

/*
 * DOCU: Build the page title, description, and share tags from the published profile
 * Runs on the server, so link previews in chats and social apps show the name and bio.
 * @param {Object} props - Route props with the params promise
 * @returns {Promise<Object>} - Next.js metadata object
 *
 */
export async function generateMetadata({ params }) {
    const { username } = await params;

    if (!USERNAME_PATTERN.test(username)) {
        return NOT_FOUND_METADATA;
    }

    try {
        const page = await getPublicPage(username);

        if (!page) {
            return NOT_FOUND_METADATA;
        }

        const name = page.displayName || username;
        const description = page.bio || `${name} on ${SITE_NAME}.`;

        return {
            robots: { index: Boolean(page.bio) || page.blocks.length > 0 },
            title: `${name} · ${SITE_NAME}`,
            description,
            alternates: { canonical: `/${username}` },
            openGraph: { title: name, description, type: "profile", url: `/${username}`, siteName: SITE_NAME },
            twitter: { card: "summary_large_image", title: name, description },
        };
    } catch (error) {
        return { title: SITE_NAME };
    }
}

async function Connection() {
    await connection();

    return null;
}

/*
 * Marks the page as request-time. The metadata above reads the route params and the database,
 * and Next.js needs this marker to allow that while the rest of the page streams in.
 */
function DynamicMarker() {
    return (
        <Suspense>
            <Connection />
        </Suspense>
    );
}

async function PublicProfile({ params }) {
    const { username } = await params;

    if (!USERNAME_PATTERN.test(username)) {
        notFound();
    }

    const page = await getPublicPage(username);

    if (!page) {
        notFound();
    }

    return (
        <>
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "ProfilePage",
                    mainEntity: {
                        "@type": "Person",
                        name: page.displayName || username,
                        description: page.bio || undefined,
                        url: `${getSiteUrl()}/${username}`,
                    },
                }}
            />
            <PublicPage page={page} />
        </>
    );
}

function Page({ params }) {
    return (
        <>
            <Suspense fallback={<p className="public__loading">Loading...</p>}>
                <PublicProfile params={params} />
            </Suspense>
            <DynamicMarker />
        </>
    );
}

export default Page;