export const SITE_NAME = "Klickt";
export const SITE_DOMAIN = "klickt.go-live.me";
export const SUPPORT_EMAIL = "jcsngcn@gmail.com";
export const LEGAL_UPDATED = "November 1, 2026";

export const NAV_ITEMS = [
    { key: "dashboard", enabled: true },
    { key: "analytics", enabled: false },
    { key: "settings", enabled: false },
];

export const DEVICES = ["desktop", "mobile"];

export const THEMES = {
    minimal: {
        label: "Minimal",
        note: "Clean white",
        bg: "#FFFFFF",
        text: "#111111",
        card: "#FFFFFF",
        accent: "#111111",
        onAccent: "#FFFFFF",
        button: "#111111",
        onButton: "#FFFFFF",
        avatar: "#111111",
        ring: "rgba(0, 0, 0, 0.1)",
        ringWidth: "1px",
    },
    dark: {
        label: "Dark",
        note: "Midnight",
        bg: "#0E0E10",
        text: "#F5F5F5",
        card: "#1E1E22",
        accent: "#F5F5F5",
        onAccent: "#0E0E10",
        button: "#F5F5F5",
        onButton: "#0E0E10",
        avatar: "#2A2A2F",
        ring: "rgba(255, 255, 255, 0.16)",
        ringWidth: "1px",
    },
    bold: {
        label: "Bold",
        note: "Pop yellow",
        bg: "#FFFBEB",
        text: "#111111",
        card: "#FFFFFF",
        accent: "#FF4D2E",
        onAccent: "#111111",
        button: "#111111",
        onButton: "#FFFFFF",
        avatar: "#111111",
        ring: "#FFE55C",
        ringWidth: "4px",
    },
    blue: {
        label: "Blue",
        note: "Calm blue",
        bg: "#EFF6FF",
        text: "#0B1B3A",
        card: "#FFFFFF",
        accent: "#2563EB",
        onAccent: "#FFFFFF",
        button: "#2563EB",
        onButton: "#FFFFFF",
        avatar: "#2563EB",
        ring: "#BFDBFE",
        ringWidth: "4px",
    },
    purple: {
        label: "Purple",
        note: "Soft violet",
        bg: "#F5F3FF",
        text: "#1E1033",
        card: "#FFFFFF",
        accent: "#7C3AED",
        onAccent: "#FFFFFF",
        button: "#7C3AED",
        onButton: "#FFFFFF",
        avatar: "#7C3AED",
        ring: "#DDD6FE",
        ringWidth: "4px",
    },
    pink: {
        label: "Pink",
        note: "Warm pink",
        bg: "#FDF2F8",
        text: "#3B0A24",
        card: "#FFFFFF",
        accent: "#DB2777",
        onAccent: "#FFFFFF",
        button: "#DB2777",
        onButton: "#FFFFFF",
        avatar: "#DB2777",
        ring: "#FBCFE8",
        ringWidth: "4px",
    },
    red: {
        label: "Red",
        note: "Bright red",
        bg: "#FEF2F2",
        text: "#3B0A0A",
        card: "#FFFFFF",
        accent: "#DC2626",
        onAccent: "#FFFFFF",
        button: "#DC2626",
        onButton: "#FFFFFF",
        avatar: "#DC2626",
        ring: "#FECACA",
        ringWidth: "4px",
    },
    green: {
        label: "Green",
        note: "Fresh green",
        bg: "#F0FDF4",
        text: "#0A2E1A",
        card: "#FFFFFF",
        accent: "#15803D",
        onAccent: "#FFFFFF",
        button: "#15803D",
        onButton: "#FFFFFF",
        avatar: "#15803D",
        ring: "#BBF7D0",
        ringWidth: "4px",
    },
};

export const QUICK_ADD = [
    { label: "Link", icon: "link", type: "link" },
    { label: "Socials", icon: "share", type: "links" },
    { label: "Project", icon: "folder", type: "project" },
    { label: "Text", icon: "type", type: "text" },
    { label: "YouTube", icon: "youtube", type: "youtube" },
    { label: "Image", icon: "image", type: "image" },
    { label: "List", icon: "list", type: "list" },
    { label: "Skills", icon: "tag", type: "tags" },
    { label: "File", icon: "file-text", type: "file" },
];

export const BLOCK_ICONS = {
    project: "folder",
    youtube: "youtube",
    links: "share",
    link: "link",
    image: "image",
    text: "type",
    list: "list",
    tags: "tag",
    file: "file-text",
};

export const BLOCK_LABELS = {
    link: "Link",
    links: "Socials",
    project: "Project",
    text: "Text",
    youtube: "YouTube",
    image: "Image",
    list: "List",
    tags: "Skills",
    file: "File",
};

export const BLOCK_DEFAULTS = {
    link: { title: "", content: "", meta: "", url: "" },
    links: { title: "Find me online", content: "|", meta: "", url: "" },
    project: { title: "", content: "", meta: "", url: "" },
    text: { title: "About", content: "", meta: "", url: "" },
    youtube: { title: "", content: "", meta: "", url: "" },
    image: { title: "", content: "", meta: "", url: "" },
    list: { title: "", content: "|", meta: "", url: "" },
    tags: { title: "", content: "", meta: "", url: "" },
    file: { title: "Resume", content: "", meta: "", url: "" },
};

export const BLOCK_FIELDS = {
    link: {
        urlFirst: true,
        icon: true,
        url: "Paste a link",
        title: "Title (optional, auto from the link)",
        content: "Description (optional)",
    },
    links: { title: "Heading", titlePlaceholder: "Find me online", editor: "links" },
    project: {
        image: "Thumbnail (optional)",
        imageHint: "Shown on the project card. Without one, a color tile is used.",
        content: "Tags (comma separated)",
        meta: "Year",
        url: "Project link (optional)",
        urlHint: "GitHub repo, live site, or a demo video.",
        urlLast: true,
    },
    text: { content: "Text", long: true },
    youtube: {
        urlFirst: true,
        url: "Paste a YouTube link",
        title: "Title (auto-filled)",
        meta: "Channel (auto-filled)",
    },
    image: {
        image: "Image",
        imageHint: "PNG, JPG, or WebP. Resized and saved automatically.",
        content: "Caption",
    },
    list: { title: "Heading", titlePlaceholder: "Schedule, Education, Gear...", editor: "list" },
    tags: {
        title: "Heading",
        titlePlaceholder: "Skills, Tools, Games...",
        content: "Items (comma separated)",
        long: true,
    },
    file: {
        file: "PDF file",
        fileHint: "PDF only, up to 5 MB. Anyone with the page link can open it, so remove private details first.",
        title: "Title",
        titlePlaceholder: "Resume",
        content: "Description (optional)",
    },
};

export const PROJECT_COLORS = ["#E8E6FF", "#FFE9D6", "#D6F5E6", "#FFF1B8", "#FFD9E4"];

export const BLOCK_LIMITS = { title: 200, content: 4000, meta: 50, url: 500 };

export const PROFILE_LIMITS = { name: 80, bio: 120, status: 40, location: 60, contact: 200 };

export const MAX_BLOCKS = 30;