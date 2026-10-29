import { IMAGE_BUCKET } from "./imageUrl";

const MAX_INPUT_BYTES = 10 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const BLOCK_IMAGE_OPTIONS = { prefix: "", maxSide: 1280, square: false, quality: 0.82 };
export const AVATAR_OPTIONS = { prefix: "avatar-", maxSide: 512, square: true, quality: 0.85 };

const canvasToBlob = (canvas, type, quality) =>
    new Promise((resolve) => canvas.toBlob(resolve, type, quality));

/*
 * DOCU: Resize an image and convert it to WebP (JPEG when WebP is not supported)
 * Never enlarges a small image. A square option crops the center. Drawing on a canvas
 * also removes EXIF data such as GPS location.
 * @param {File} file - Image picked by the user
 * @param {Object} options - maxSide, square, and quality
 * @returns {Promise<Blob|null>} - Compressed image
 * @throws {Error} - When the browser cannot read the image
 *
 */
async function compressImage(file, { maxSide, square, quality }) {
    const bitmap = await createImageBitmap(file);

    let sourceX = 0;
    let sourceY = 0;
    let sourceWidth = bitmap.width;
    let sourceHeight = bitmap.height;

    if (square) {
        const side = Math.min(sourceWidth, sourceHeight);

        sourceX = Math.round((sourceWidth - side) / 2);
        sourceY = Math.round((sourceHeight - side) / 2);
        sourceWidth = side;
        sourceHeight = side;
    }

    const scale = Math.min(1, maxSide / Math.max(sourceWidth, sourceHeight));
    const width = Math.max(1, Math.round(sourceWidth * scale));
    const height = Math.max(1, Math.round(sourceHeight * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
    context.drawImage(bitmap, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, width, height);
    bitmap.close();

    const webp = await canvasToBlob(canvas, "image/webp", quality);

    if (webp && webp.type === "image/webp") {
        return webp;
    }

    return canvasToBlob(canvas, "image/jpeg", quality + 0.03);
}

/*
 * DOCU: Upload an image to the user's folder in Storage
 * @param {SupabaseClient} supabase - Browser client
 * @param {File} file - Image picked by the user
 * @param {Object} options - BLOCK_IMAGE_OPTIONS or AVATAR_OPTIONS
 * @returns {Promise<string>} - Storage path to save on the block or profile
 * @throws {Error} - Error with a message that is safe to show to the user
 *
 */
export async function uploadImage(supabase, file, options = BLOCK_IMAGE_OPTIONS) {
    if (!ACCEPTED_TYPES.includes(file.type)) {
        throw new Error("Use a PNG, JPG, or WebP image.");
    }

    if (file.size > MAX_INPUT_BYTES) {
        throw new Error("Image is too large. Use one under 10 MB.");
    }

    const { data } = await supabase.auth.getUser();

    if (!data.user) {
        throw new Error("Log in again to upload.");
    }

    let blob = null;

    try {
        blob = await compressImage(file, options);
    } catch (error) {
        throw new Error("Could not read this image.");
    }

    if (!blob) {
        throw new Error("Could not read this image.");
    }

    const extension = blob.type === "image/webp" ? "webp" : "jpg";
    const path = `${data.user.id}/${options.prefix}${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage.from(IMAGE_BUCKET).upload(path, blob, {
        contentType: blob.type,
        cacheControl: "31536000",
        upsert: false,
    });

    if (error) {
        throw new Error("Upload failed. Try again.");
    }

    return path;
}

/*
 * DOCU: Delete an uploaded image. A failure is ignored because the file is only unused.
 * @param {SupabaseClient} supabase - Browser client
 * @param {string} path - Storage path
 * @returns {Promise<boolean>} - True when the file was removed
 *
 */
export async function removeImage(supabase, path) {
    try {
        const { error } = await supabase.storage.from(IMAGE_BUCKET).remove([path]);

        return !error;
    } catch (error) {
        return false;
    }
}