import { createBrowserClient } from "@supabase/ssr";

/*
 * DOCU: Create the Supabase client for code that runs in the browser
 * @returns {SupabaseClient} - Browser client
 *
 */
export function createClient() {
    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    );
}