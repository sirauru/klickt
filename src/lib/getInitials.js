/*
 * DOCU: Build avatar initials from a display name
 * @param {string} name - Display name
 * @returns {string} - Up to two uppercase letters, or "?" when the name is empty
 *
 */
export function getInitials(name) {
    const parts = (name || "").trim().split(/\s+/).filter(Boolean);

    if (parts.length === 0) {
        return "?";
    }

    const first = parts[0].charAt(0);
    const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";

    return (first + last).toUpperCase();
}