import { toSafeUrl } from "@/lib/safeUrl";

const MAX_USERNAME_ATTEMPTS = 5;
const UNIQUE_VIOLATION = "23505";
const BLOCK_COLUMNS = "id, type, title, content, meta, url, image_path, file_path, is_sample";

/*
 * DOCU: Build a starting username from an email address
 * @param {string} email - User email
 * @returns {string} - Username such as "john-4821"
 *
 */
const makeUsername = (email) => {
    const base = email.split("@")[0].toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20) || "user";
    const suffix = Math.floor(1000 + Math.random() * 9000);

    return `${base}-${suffix}`;
};

/*
 * DOCU: Convert block rows from the database into editor blocks
 * @param {Array} rows - Rows from the blocks table
 * @returns {Array} - Blocks shaped as { id, type, title, content, meta, url, imagePath }
 *
 */
const toBlocks = (rows) =>
    rows.map(({ id, type, title, content, meta, url, image_path, file_path, is_sample }) => ({
        id,
        type,
        title,
        content,
        meta,
        url,
        imagePath: image_path,
        filePath: file_path,
        isSample: is_sample,
    }));

/*
 * DOCU: Convert an editor block into a database row
 * @param {Object} block - Editor block
 * @param {string} userId - Owner id
 * @param {number} position - Order in the page
 * @returns {Object} - Row for the blocks table
 *
 */
const toRow = (block, userId, position) => ({
    id: block.id,
    user_id: userId,
    type: block.type,
    title: block.title,
    content: block.content,
    meta: block.meta || "",
    url: toSafeUrl(block.url),
    image_path: block.imagePath || "",
    file_path: block.filePath || "",
    is_sample: Boolean(block.isSample),
    position,
});

/*
 * DOCU: Load the profile and blocks of a user
 * @param {SupabaseClient} supabase - Browser client
 * @param {string} userId - Auth user id
 * @returns {Promise<Object|null>} - Page state, or null when the user has no profile yet
 * @throws {Error} - Database error
 *
 */
export async function loadPage(supabase, userId) {
    const { data: profile, error } = await supabase
        .from("profiles")
        .select("username, display_name, bio, status, location, contact, avatar_path, theme, template, is_published")
        .eq("id", userId)
        .maybeSingle();

    if (error) {
        throw error;
    }

    if (!profile) {
        return null;
    }

    const { data: rows, error: blocksError } = await supabase
        .from("blocks")
        .select(BLOCK_COLUMNS)
        .eq("user_id", userId)
        .order("position", { ascending: true });

    if (blocksError) {
        throw blocksError;
    }

    return {
        displayName: profile.display_name,
        bio: profile.bio,
        status: profile.status,
        location: profile.location,
        contact: profile.contact,
        avatarPath: profile.avatar_path,
        username: profile.username,
        themeKey: profile.theme,
        templateId: profile.template,
        isPublished: profile.is_published,
        blocks: toBlocks(rows),
    };
}

/*
 * DOCU: Load a published page by username for the public route
 * @param {SupabaseClient} supabase - Anonymous client
 * @param {string} username - Username from the URL
 * @returns {Promise<Object|null>} - Public page state, or null when missing or unpublished
 * @throws {Error} - Database error
 *
 */
export async function loadPublicPage(supabase, username) {
    const { data: profile, error } = await supabase
        .from("profiles")
        .select("id, display_name, bio, status, location, contact, avatar_path, theme")
        .eq("username", username)
        .eq("is_published", true)
        .maybeSingle();

    if (error) {
        throw error;
    }

    if (!profile) {
        return null;
    }

    const { data: rows, error: blocksError } = await supabase
        .from("blocks")
        .select(BLOCK_COLUMNS)
        .eq("user_id", profile.id)
        .eq("is_sample", false)
        .order("position", { ascending: true });

    if (blocksError) {
        throw blocksError;
    }

    return {
        displayName: profile.display_name,
        bio: profile.bio,
        status: profile.status,
        location: profile.location,
        contact: profile.contact,
        avatarPath: profile.avatar_path,
        themeKey: profile.theme,
        blocks: toBlocks(rows),
    };
}

/*
 * DOCU: Create the first, empty profile for a new user
 * The page starts with no blocks and no status so the user decides what to show.
 * Retries with a new username when the generated one is taken.
 * @param {SupabaseClient} supabase - Browser client
 * @param {Object} user - Auth user object
 * @returns {Promise<Object>} - Page state of the new profile
 * @throws {Error} - Database error
 *
 */
export async function createDefaultPage(supabase, user) {
    const meta = user.user_metadata || {};
    const displayName = (meta.full_name || meta.name || user.email.split("@")[0]).slice(0, 80);

    let username = "";
    let lastError = null;

    for (let attempt = 0; attempt < MAX_USERNAME_ATTEMPTS; attempt += 1) {
        username = makeUsername(user.email);

        const { error } = await supabase.from("profiles").insert({
            id: user.id,
            username,
            display_name: displayName,
            bio: "",
            status: "",
            location: "",
            theme: "minimal",
            is_published: false,
        });

        if (!error) {
            lastError = null;
            break;
        }

        lastError = error;

        if (error.code !== UNIQUE_VIOLATION || !error.message.includes("username")) {
            break;
        }
    }

    if (lastError) {
        throw lastError;
    }

    return {
        displayName,
        bio: "",
        status: "",
        location: "",
        contact: "",
        avatarPath: "",
        username,
        themeKey: "minimal",
        templateId: "",
        isPublished: false,
        blocks: [],
    };
}

/*
 * DOCU: Save the whole page. Updates the profile, upserts blocks, and deletes removed blocks.
 * A taken username is not an error. The old username is kept and usernameTaken is true.
 * @param {SupabaseClient} supabase - Browser client
 * @param {string} userId - Auth user id
 * @param {Object} page - Page state to save
 * @param {string} fallbackUsername - Last saved username, used when the new one is taken
 * @returns {Promise<{usernameTaken: boolean}>} - Save result
 * @throws {Error} - Database error
 *
 */
export async function savePage(supabase, userId, page, fallbackUsername) {
    let usernameTaken = false;

    const fields = {
        display_name: page.displayName,
        bio: page.bio,
        status: page.status,
        location: page.location,
        avatar_path: page.avatarPath || "",
        contact: page.contact || "",
        theme: page.themeKey,
        template: page.templateId || "",
        is_published: page.isPublished,
    };

    let { error } = await supabase
        .from("profiles")
        .update({ ...fields, username: page.username })
        .eq("id", userId);

    if (error && error.code === UNIQUE_VIOLATION) {
        usernameTaken = true;

        ({ error } = await supabase
            .from("profiles")
            .update({ ...fields, username: fallbackUsername })
            .eq("id", userId));
    }

    if (error) {
        throw error;
    }

    const rows = page.blocks.map((block, index) => toRow(block, userId, index));

    if (rows.length > 0) {
        const { error: upsertError } = await supabase.from("blocks").upsert(rows, { onConflict: "id" });

        if (upsertError) {
            throw upsertError;
        }
    }

    let deleteQuery = supabase.from("blocks").delete().eq("user_id", userId);

    if (rows.length > 0) {
        deleteQuery = deleteQuery.not("id", "in", `(${rows.map((row) => row.id).join(",")})`);
    }

    const { error: deleteError } = await deleteQuery;

    if (deleteError) {
        throw deleteError;
    }

    return { usernameTaken };
}