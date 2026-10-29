import { toSafeUrl } from "./safeUrl";

const PLATFORMS = [
    ["github.com", "GitHub"],
    ["gitlab.com", "GitLab"],
    ["linkedin.com", "LinkedIn"],
    ["x.com", "X"],
    ["twitter.com", "X"],
    ["instagram.com", "Instagram"],
    ["facebook.com", "Facebook"],
    ["threads.net", "Threads"],
    ["bsky.app", "Bluesky"],
    ["youtube.com", "YouTube"],
    ["youtu.be", "YouTube"],
    ["tiktok.com", "TikTok"],
    ["twitch.tv", "Twitch"],
    ["behance.net", "Behance"],
    ["dribbble.com", "Dribbble"],
    ["figma.com", "Figma"],
    ["medium.com", "Medium"],
    ["dev.to", "DEV"],
    ["codepen.io", "CodePen"],
    ["stackoverflow.com", "Stack Overflow"],
    ["leetcode.com", "LeetCode"],
    ["kaggle.com", "Kaggle"],
    ["npmjs.com", "npm"],
    ["notion.so", "Notion"],
    ["spotify.com", "Spotify"],
    ["discord.gg", "Discord"],
    ["discord.com", "Discord"],
    ["t.me", "Telegram"],
    ["wa.me", "WhatsApp"],
    ["whatsapp.com", "WhatsApp"],
    ["reddit.com", "Reddit"],
    ["pinterest.com", "Pinterest"],
];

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

    if (safe.startsWith("mailto:")) {
        return "Email";
    }

    try {
        const host = new URL(safe).hostname.replace(/^www\./, "").toLowerCase();
        const match = PLATFORMS.find(([domain]) => host === domain || host.endsWith(`.${domain}`));

        return match ? match[1] : host;
    } catch (error) {
        return "";
    }
}

/*
 * DOCU: Pick the title to show for a block in lists
 * A Link block without a title uses the label guessed from its URL.
 * @param {Object} block - Editor block
 * @returns {string} - Title text
 *
 */
export function getBlockTitle(block) {
    if (block.title) {
        return block.title;
    }

    if (block.type === "link") {
        return guessLabel(block.url) || "Untitled";
    }

    return "Untitled";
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