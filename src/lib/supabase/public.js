import { createClient } from "@supabase/supabase-js";

/*
 * DOCU: Create a Supabase client for public reads without cookies
 * Row Level Security lets it read published pages only.
 * @returns {SupabaseClient} - Anonymous client
 *
 */
export function createPublicClient() {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
        { auth: { persistSession: false, autoRefreshToken: false } }
    );
}