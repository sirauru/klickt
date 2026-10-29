import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/*
 * DOCU: Finish Google sign in and email confirmation links
 * Swaps the code in the URL for a session, then redirects.
 * @param {Request} request - Callback request with ?code=
 * @returns {Promise<NextResponse>} - Redirect to the app or back to /login
 *
 */
export async function GET(request) {
    const { searchParams, origin } = new URL(request.url);
    const code = searchParams.get("code");
    const rawNext = searchParams.get("next") ?? "/dashboard";
    const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/dashboard";

    if (code) {
        const supabase = await createClient();
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (!error) {
            return NextResponse.redirect(`${origin}${next}`);
        }
    }

    return NextResponse.redirect(`${origin}/login?error=auth`);
}