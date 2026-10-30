import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import { loadPublicPage } from "@/lib/pageApi";

/*
 * DOCU: Load a published page once per request
 * The page, its metadata, and its share card all call this, but the database is read once.
 * @param {string} username - Username from the URL
 * @returns {Promise<Object|null>} - Public page state, or null when missing or unpublished
 *
 */
export const getPublicPage = cache(async (username) => loadPublicPage(createPublicClient(), username));