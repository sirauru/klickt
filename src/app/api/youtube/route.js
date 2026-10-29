import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const ID_PATTERN = /^[\w-]{11}$/;

/*
 * DOCU: Return the title and channel name of a YouTube video
 * Uses YouTube's public oEmbed endpoint, so no API key is needed. Logged in users only.
 * @param {Request} request - Request with ?id=VIDEO_ID
 * @returns {Promise<NextResponse>} - JSON { title, author }, or an error status
 *
 */
export async function GET(request) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
        return NextResponse.json({ error: "Not signed in" }, { status: 401 });
    }

    const id = new URL(request.url).searchParams.get("id") || "";

    if (!ID_PATTERN.test(id)) {
        return NextResponse.json({ error: "Invalid video id" }, { status: 400 });
    }

    try {
        const videoUrl = `https://www.youtube.com/watch?v=${id}`;
        const target = `https://www.youtube.com/oembed?url=${encodeURIComponent(videoUrl)}&format=json`;
        const response = await fetch(target, { signal: AbortSignal.timeout(5000) });

        if (!response.ok) {
            return NextResponse.json({ error: "Video not found" }, { status: 404 });
        }

        const info = await response.json();

        return NextResponse.json(
            { title: info.title || "", author: info.author_name || "" },
            { headers: { "Cache-Control": "private, max-age=86400" } }
        );
    } catch (error) {
        return NextResponse.json({ error: "Lookup failed" }, { status: 502 });
    }
}