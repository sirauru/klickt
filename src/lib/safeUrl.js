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

const CONTACT_EMAIL = /^[^\s@/:]+@[^\s@/:]+\.[a-z]{2,}$/i;
const CONTACT_HOST = /^([a-z0-9-]+\.)+[a-z]{2,}$/i;

/*
 * DOCU: Turn the Get in touch text into a link, only when it is a real contact
 * Accepts an email or a link with a real domain. Anything else returns "".
 * @param {string} value - Raw contact text
 * @returns {string} - mailto or https link, or "" when the text is not a real contact
 *
 */
export function toContactUrl(value) {
    const raw = (value || "").trim();

    if (!raw) {
        return "";
    }

    if (CONTACT_EMAIL.test(raw)) {
        return `mailto:${raw}`;
    }

    const safe = toSafeUrl(raw);

    if (!safe || safe.startsWith("mailto:")) {
        return "";
    }

    try {
        return CONTACT_HOST.test(new URL(safe).hostname) ? safe : "";
    } catch (error) {
        return "";
    }
}