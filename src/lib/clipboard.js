/*
 * DOCU: Copy text to the clipboard
 * Falls back to a hidden textarea when the Clipboard API is blocked.
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} - True when the text was copied
 *
 */
export async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);

        return true;
    } catch (error) {
        try {
            const field = document.createElement("textarea");

            field.value = text;
            field.setAttribute("readonly", "");
            field.style.position = "fixed";
            field.style.opacity = "0";
            document.body.appendChild(field);
            field.select();

            const isCopied = document.execCommand("copy");

            document.body.removeChild(field);

            return isCopied;
        } catch (fallbackError) {
            return false;
        }
    }
}