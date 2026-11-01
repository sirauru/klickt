import { splitList } from "./splitList";
import { guessLabel } from "./linkLabel";
import { resolveIcon } from "./linkIcons";
import { toSafeUrl } from "./safeUrl";

/*
 * DOCU: Read the rows stored in a Links block
 * Each line is "label|url|icon". Label and icon are optional. Values are not trimmed so typing spaces works.
 * Old content such as "GitHub, LinkedIn" on one line is split by commas.
 * @param {string} content - Block content
 * @returns {Array<{label: string, url: string, icon: string}>} - Rows in order
 *
 */
export function parseLinkRows(content) {
    const text = content || "";

    if (!text) {
        return [];
    }

    const lines = text.includes("\n") || text.includes("|") ? text.split("\n") : splitList(text);

    return lines
        .filter((line) => line.trim() !== "")
        .map((line) => {
            const [label = "", url = "", icon = ""] = line.split("|");

            return { label, url, icon: icon.trim() };
        });
}

/*
 * DOCU: Turn rows back into the stored text
 * @param {Array<{label: string, url: string, icon: string}>} rows - Rows from the editor
 * @returns {string} - Text with one line per row
 *
 */
export function serializeLinkRows(rows) {
    return rows
        .map(({ label, url, icon }) => (icon ? `${label}|${url}|${icon}` : `${label}|${url}`))
        .join("\n");
}

/*
 * DOCU: Build the links to show on the page
 * An empty label becomes the label guessed from the URL. Rows with no label are dropped.
 * @param {string} content - Block content
 * @returns {Array<{label: string, url: string, icon: string}>} - Links with safe URLs and a resolved icon key
 *
 */
export function parseLinks(content) {
    return parseLinkRows(content)
        .map((row) => {
            const url = toSafeUrl(row.url);
            const label = row.label.trim() || guessLabel(url);

            return { label, url, icon: resolveIcon(row.icon, url).key };
        })
        .filter((item) => item.label);
}