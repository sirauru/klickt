import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

const PROTECTED_PATHS = ["/dashboard"];
const AUTH_PAGES = ["/login", "/signup"];
const LANDING_PATH = "/";

/*
 * DOCU: Check if a pathname is one of the listed paths or inside one
 * @param {string} pathname - Request path
 * @param {string[]} paths - Paths to compare
 * @returns {boolean} - True when it matches
 *
 */
const matchesPath = (pathname, paths) =>
    paths.some((path) => pathname === path || pathname.startsWith(`${path}/`));

/*
 * DOCU: Redirect to another path and keep the refreshed auth cookies
 * @param {NextRequest} request - Incoming request
 * @param {NextResponse} response - Response that holds the refreshed cookies
 * @param {string} pathname - Target path
 * @returns {NextResponse} - Redirect response
 *
 */
const redirectTo = (request, response, pathname) => {
    const url = request.nextUrl.clone();

    url.pathname = pathname;
    url.search = "";

    const redirect = NextResponse.redirect(url);

    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));

    return redirect;
};

/*
 * DOCU: Refresh the auth session and guard the routes
 * Only /dashboard needs a session. Signed in users skip /, /login, and /signup.
 * Public pages pass through without a session check.
 * @param {NextRequest} request - Incoming request
 * @returns {Promise<NextResponse>} - Response with updated cookies
 *
 */
export async function updateSession(request) {
    const { pathname } = request.nextUrl;
    const isProtected = matchesPath(pathname, PROTECTED_PATHS);
    const isAuthPage = matchesPath(pathname, AUTH_PAGES);
    const isLanding = pathname === LANDING_PATH;

    if (!isProtected && !isAuthPage && !isLanding) {
        return NextResponse.next({ request });
    }

    let response = NextResponse.next({ request });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
                    response = NextResponse.next({ request });
                    cookiesToSet.forEach(({ name, value, options }) =>
                        response.cookies.set(name, value, options)
                    );
                },
            },
        }
    );

    const { data } = await supabase.auth.getClaims();
    const isSignedIn = Boolean(data?.claims);

    if (!isSignedIn && isProtected) {
        return redirectTo(request, response, "/login");
    }

    if (isSignedIn && (isAuthPage || isLanding)) {
        return redirectTo(request, response, "/dashboard");
    }

    return response;
}