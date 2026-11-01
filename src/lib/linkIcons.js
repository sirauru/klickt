import { ICON_LIST, ICON_MAP } from "@/data/brandIcons";
import { toSafeUrl } from "@/lib/safeUrl";

/*
 * DOCU: Get an icon entry by its saved key
 * @param {string} key - Saved icon key
 * @returns {Object|null} - Icon entry, or null when the key is empty or unknown
 *
 */
export function getIconDef(key) {
    return ICON_MAP[key] || null;
}

/*
 * DOCU: Find the icon of a site from its address
 * An email address gets the mail icon. A known site gets its brand icon.
 * @param {string} value - Raw link text
 * @returns {Object|null} - Icon entry, or null when nothing matches
 *
 */
export function findIconByUrl(value) {
    const safe = toSafeUrl(value);

    if (!safe) {
        return null;
    }

    if (safe.startsWith("mailto:")) {
        return ICON_MAP.mail;
    }

    try {
        const host = new URL(safe).hostname.replace(/^www\./, "").toLowerCase();

        return (
            ICON_LIST.find((icon) => icon.domains.some((domain) => host === domain || host.endsWith(`.${domain}`))) ||
            null
        );
    } catch (error) {
        return null;
    }
}

/*
 * DOCU: Pick the icon to show for a link
 * The icon the user chose wins. Then the icon of the site. Then the plain link icon.
 * @param {string} key - Icon key chosen by the user, or ""
 * @param {string} url - Link address
 * @returns {Object} - Icon entry
 *
 */
export function resolveIcon(key, url) {
    return getIconDef(key) || findIconByUrl(url) || ICON_MAP.link;
}