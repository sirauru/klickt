import { Suspense } from "react";
import { notFound } from "next/navigation";
import PublicPage from "@/components/public/PublicPage";
import { createPublicClient } from "@/lib/supabase/public";
import { loadPublicPage } from "@/lib/pageApi";

const USERNAME_PATTERN = /^[a-z0-9-]{3,30}$/;

async function PublicProfile({ params }) {
    const { username } = await params;

    if (!USERNAME_PATTERN.test(username)) {
        notFound();
    }

    const page = await loadPublicPage(createPublicClient(), username);

    if (!page) {
        notFound();
    }

    return <PublicPage page={page} username={username} />;
}

function Page({ params }) {
    return (
        <Suspense fallback={<p className="public__loading">Loading...</p>}>
            <PublicProfile params={params} />
        </Suspense>
    );
}

export default Page;