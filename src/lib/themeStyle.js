/*
 * DOCU: Turn a theme into the CSS variables used by the preview and the public page
 * @param {Object} theme - Theme from THEMES
 * @returns {Object} - Style object with --t-* variables
 *
 */
export function getThemeStyle(theme) {
    return {
        "--t-bg": theme.bg,
        "--t-text": theme.text,
        "--t-card": theme.card,
        "--t-accent": theme.accent,
        "--t-on-accent": theme.onAccent,
        "--t-button": theme.button,
        "--t-on-button": theme.onButton,
        "--t-avatar": theme.avatar,
        "--t-ring": theme.ring,
        "--t-ring-width": theme.ringWidth,
    };
}