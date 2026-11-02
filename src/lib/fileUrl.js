export const FILE_BUCKET = "block-files";

const FILE_PATH_PATTERN = /^[0-9a-f-]{36}\/[0-9a-f-]{36}\.pdf$/;

/*
 * DOCU: Build the public address of an uploaded PDF
 * Rejects any path that does not look like one made by the uploader.
 * @param {string} path - Storage path saved on a block
 * @returns {string} - Public file URL, or "" when the path is empty or invalid
 *
 */
export function getFileUrl(path) {
    if (!path || !FILE_PATH_PATTERN.test(path)) {
        return "";
    }

    return `/files/${path}`;
}