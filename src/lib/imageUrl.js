export const IMAGE_BUCKET = "block-images";

const IMAGE_PATH_PATTERN = /^[0-9a-f-]{36}\/(avatar-)?[0-9a-f-]{36}\.(webp|jpg)$/;

/*
 * DOCU: Build the public address of an uploaded image
 * Rejects any path that does not look like one made by the uploader.
 * @param {string} path - Storage path saved on a block or profile
 * @returns {string} - Public image URL, or "" when the path is empty or invalid
 *
 */
export function getImageUrl(path) {
    if (!path || !IMAGE_PATH_PATTERN.test(path)) {
        return "";
    }

    return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${IMAGE_BUCKET}/${path}`;
}