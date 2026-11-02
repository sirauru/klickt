import { findIconByUrl } from "./linkIcons";
import { toSafeUrl } from "./safeUrl";

/*
 * DOCU: Guess a link label from the address
 * Known sites get their name (github.com is GitHub). An email is "Email".
 * Any other site shows its domain without www.
 * @param {string} value - Raw link text
 * @returns {string} - Label, or "" when the value is empty or unsafe
 *
 */
export function guessLabel(value) {
    const safe = toSafeUrl(value);

    if (!safe) {
        return "";
    }

    const icon = findIconByUrl(safe);

    if (icon) {
        return icon.label;
    }

    try {
        return new URL(safe).hostname.replace(/^www\./, "").toLowerCase();
    } catch (error) {
        return "";
    }
}

const EMPTY_TITLES = {
    link: "New link",
    links: "Socials",
    project: "New project",
    text: "Text",
    youtube: "New video",
    image: "New image",
    list: "New list",
    tags: "Skills",
    file: "New file",
};

/*
 * DOCU: Pick the title to show for a block in lists
 * A Link block without a title uses the label guessed from its URL.
 * A block without a title falls back to a name for its type.
 * @param {Object} block - Editor block
 * @returns {string} - Title text
 *
 */
export function getBlockTitle(block) {
    if (block.title) {
        return block.title;
    }

    if (block.type === "link") {
        const label = guessLabel(block.url);

        if (label) {
            return label;
        }
    }

    return EMPTY_TITLES[block.type] || "Untitled";
}

const ACTION_LABELS = [
    [["github.com", "gitlab.com", "bitbucket.org"], "View code"],
    [["youtube.com", "youtu.be", "vimeo.com", "loom.com"], "Watch demo"],
    [["figma.com", "behance.net", "dribbble.com"], "View design"],
];

/*
 * DOCU: Pick the button text of a project card from its link
 * A GitHub link says "View code", a video says "Watch demo", anything else "View project".
 * @param {string} value - Project link
 * @returns {string} - Button text
 *
 */
export function getActionLabel(value) {
    const safe = toSafeUrl(value);

    if (!safe) {
        return "View project";
    }

    if (safe.startsWith("mailto:")) {
        return "Get in touch";
    }

    try {
        const host = new URL(safe).hostname.replace(/^www\./, "").toLowerCase();
        const match = ACTION_LABELS.find(([domains]) =>
            domains.some((domain) => host === domain || host.endsWith(`.${domain}`))
        );

        return match ? match[1] : "View project";
    } catch (error) {
        return "View project";
    }
}