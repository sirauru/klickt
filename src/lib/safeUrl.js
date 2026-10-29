/*
 * DOCU: Turn user input into a safe link, or an empty string
 * Allows http, https, and mailto only. A bare domain gets https://. A bare email gets mailto:.
 * @param {string} value - Raw link text
 * @returns {string} - Safe absolute link, or "" when the value is empty or unsafe
 *
 */
export function toSafeUrl(value) {
    const raw = (value || "").trim();

    if (!raw) {
        return "";
    }

    if (/^[^\s@/:]+@[^\s@/:]+\.[^\s@/:]+$/.test(raw)) {
        return `mailto:${raw}`;
    }

    const candidate = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`;

    try {
        const url = new URL(candidate);

        return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : "";
    } catch (error) {
        return "";
    }
}