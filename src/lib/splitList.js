/*
 * DOCU: Split a comma separated string into a clean list
 * @param {string} value - Comma separated text
 * @returns {string[]} - Trimmed items without empty values
 *
 */
export function splitList(value) {
    return (value || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
}