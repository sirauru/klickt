/*
 * DOCU: Read the rows stored in a List block
 * Each line is "label|detail". Values are not trimmed so typing spaces works.
 * @param {string} content - Block content
 * @returns {Array<{label: string, detail: string}>} - Rows in order
 *
 */
export function parseListRows(content) {
    return (content || "")
        .split("\n")
        .filter((line) => line.trim() !== "")
        .map((line) => {
            const [label = "", ...rest] = line.split("|");

            return { label, detail: rest.join("|") };
        });
}

/*
 * DOCU: Turn rows back into the stored text
 * @param {Array<{label: string, detail: string}>} rows - Rows from the editor
 * @returns {string} - Text with one "label|detail" line per row
 *
 */
export function serializeListRows(rows) {
    return rows.map(({ label, detail }) => `${label}|${detail}`).join("\n");
}

/*
 * DOCU: Build the rows to show on the page. Rows with no text are dropped.
 * @param {string} content - Block content
 * @returns {Array<{label: string, detail: string}>} - Trimmed rows
 *
 */
export function parseListItems(content) {
    return parseListRows(content)
        .map(({ label, detail }) => ({ label: label.trim(), detail: detail.trim() }))
        .filter((row) => row.label || row.detail);
}