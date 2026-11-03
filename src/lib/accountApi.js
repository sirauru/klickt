import { FILE_BUCKET } from "./fileUrl";
import { IMAGE_BUCKET } from "./imageUrl";

/*
 * DOCU: Delete every file in the user's folder of one bucket
 * Repeats until the folder is empty, since a listing returns at most 100 files.
 * @param {SupabaseClient} supabase - Browser client
 * @param {string} bucket - Bucket name
 * @param {string} userId - Auth user id, also the folder name
 * @throws {Error} - Storage error
 *
 */
async function emptyFolder(supabase, bucket, userId) {
    for (;;) {
        const { data, error } = await supabase.storage.from(bucket).list(userId, { limit: 100 });

        if (error) {
            throw error;
        }

        if (!data || data.length === 0) {
            return;
        }

        const { data: removed, error: removeError } = await supabase.storage
            .from(bucket)
            .remove(data.map((file) => `${userId}/${file.name}`));

        if (removeError) {
            throw removeError;
        }

        if (!removed || removed.length === 0) {
            throw new Error("Files could not be removed.");
        }
    }
}

/*
 * DOCU: Delete the account of the signed in user
 * Removes uploaded images and PDFs first, then calls the database function that deletes the account.
 * The profile and blocks are removed by cascade.
 * @param {SupabaseClient} supabase - Browser client
 * @param {string} userId - Auth user id
 * @throws {Error} - Storage or database error
 *
 */
export async function deleteAccount(supabase, userId) {
    await emptyFolder(supabase, IMAGE_BUCKET, userId);
    await emptyFolder(supabase, FILE_BUCKET, userId);

    const { error } = await supabase.rpc("delete_own_account");

    if (error) {
        throw error;
    }
}