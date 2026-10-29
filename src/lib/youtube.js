import { toSafeUrl } from "./safeUrl";

const ID_PATTERN = /^[\w-]{11}$/;

/*
 * DOCU: Get the video id from a YouTube link
 * Works with watch, youtu.be, shorts, and embed links.
 * @param {string} value - YouTube link
 * @returns {string} - 11 character video id, or "" when the link is not a YouTube video
 *
 */
export function getYouTubeId(value) {
    const safe = toSafeUrl(value);

    if (!safe) {
        return "";
    }

    try {
        const url = new URL(safe);
        const host = url.hostname.replace(/^www\./, "");
        let id = "";

        if (host === "youtu.be") {
            id = url.pathname.slice(1);
        } else if (host === "youtube.com" || host === "m.youtube.com") {
            id = url.searchParams.get("v") || url.pathname.split("/").filter(Boolean)[1] || "";
        }

        return ID_PATTERN.test(id) ? id : "";
    } catch (error) {
        return "";
    }
}