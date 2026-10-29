import { splitList } from "./splitList";
import { guessLabel } from "./linkLabel";
import { toSafeUrl } from "./safeUrl";

/*
 * DOCU: Read the rows stored in a Links block
 * Each line is "label|url". Both parts can be empty. Values are not trimmed so typing spaces works.
 * Old content such as "GitHub, LinkedIn" on one line is split by commas.
 * @param {string} content - Block content
 * @returns {Array<{label: string, url: string}>} - Rows in order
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
            const [label, ...rest] = line.split("|");

            return { label, url: rest.join("|") };
        });
}

/*
 * DOCU: Turn rows back into the stored text
 * @param {Array<{label: string, url: string}>} rows - Rows from the editor
 * @returns {string} - Text with one "label|url" line per row
 *
 */
export function serializeLinkRows(rows) {
    return rows.map(({ label, url }) => `${label}|${url}`).join("\n");
}

/*
 * DOCU: Build the links to show on the page
 * An empty label becomes the label guessed from the URL. Empty rows and unsafe links are dropped.
 * @param {string} content - Block content
 * @returns {Array<{label: string, url: string}>} - Links with safe URLs
 *
 */
export function parseLinks(content) {
    return parseLinkRows(content)
        .map((row) => {
            const url = toSafeUrl(row.url);

            return { label: row.label.trim() || guessLabel(url), url };
        })
        .filter((item) => item.label);
}