import { FILE_BUCKET } from "./fileUrl";

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const PDF_SIGNATURE = "%PDF-";

/*
 * DOCU: Turn a byte count into short text
 * @param {number} bytes - File size in bytes
 * @returns {string} - Text such as "240 KB" or "1.2 MB"
 *
 */
const formatFileSize = (bytes) => {
    if (bytes < 1024 * 1024) {
        return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

/*
 * DOCU: Upload a PDF to the user's folder in Storage
 * Checks the type, the size, and the first bytes of the file, so a renamed file is rejected.
 * @param {SupabaseClient} supabase - Browser client
 * @param {File} file - File picked by the user
 * @returns {Promise<{path: string, size: string}>} - Storage path and size text to save on the block
 * @throws {Error} - Error with a message that is safe to show to the user
 *
 */
export async function uploadPdf(supabase, file) {
    if (file.type !== "application/pdf") {
        throw new Error("Use a PDF file.");
    }

    if (file.size > MAX_FILE_BYTES) {
        throw new Error("File is too large. Use one under 5 MB.");
    }

    const header = await file.slice(0, PDF_SIGNATURE.length).text();

    if (header !== PDF_SIGNATURE) {
        throw new Error("This file is not a valid PDF.");
    }

    const { data } = await supabase.auth.getUser();

    if (!data.user) {
        throw new Error("Log in again to upload.");
    }

    const path = `${data.user.id}/${crypto.randomUUID()}.pdf`;

    const { error } = await supabase.storage.from(FILE_BUCKET).upload(path, file, {
        contentType: "application/pdf",
        cacheControl: "31536000",
        upsert: false,
    });

    if (error) {
        throw new Error("Upload failed. Try again.");
    }

    return { path, size: formatFileSize(file.size) };
}

/*
 * DOCU: Delete an uploaded PDF. A failure is ignored because the file is only unused.
 * @param {SupabaseClient} supabase - Browser client
 * @param {string} path - Storage path
 * @returns {Promise<boolean>} - True when the file was removed
 *
 */
export async function removeFile(supabase, path) {
    try {
        const { error } = await supabase.storage.from(FILE_BUCKET).remove([path]);

        return !error;
    } catch (error) {
        return false;
    }
}