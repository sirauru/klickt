export const SITE_NAME = "Klickt";
export const SITE_DOMAIN = "klickt.com";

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
        swatch: "#FFFFFF",
        bg: "#FFFFFF",
        text: "#111111",
        card: "#FFFFFF",
        accent: "#111111",
        badgeText: "#FFFFFF",
    },
    dark: {
        label: "Dark",
        note: "Midnight",
        swatch: "#111111",
        bg: "#0E0E10",
        text: "#F5F5F5",
        card: "#1A1A1E",
        accent: "#F5F5F5",
        badgeText: "#0E0E10",
    },
    bold: {
        label: "Bold",
        note: "Pop yellow",
        swatch: "#FFE55C",
        bg: "#FFFBEB",
        text: "#111111",
        card: "#FFFFFF",
        accent: "#FF4D2E",
        badgeText: "#111111",
    },
};

export const QUICK_ADD = [
    { label: "Link", icon: "link", type: "link" },
    { label: "Project", icon: "folder", type: "project" },
    { label: "Text", icon: "type", type: "text" },
    { label: "YouTube", icon: "youtube", type: "youtube" },
    { label: "Image", icon: "image", type: "image" },
];

export const BLOCK_ICONS = {
    project: "folder",
    youtube: "youtube",
    links: "link",
    link: "link",
    image: "image",
    text: "type",
};

export const BLOCK_LABELS = {
    link: "Link",
    links: "Links",
    project: "Project",
    text: "Text",
    youtube: "YouTube",
    image: "Image",
};

export const BLOCK_DEFAULTS = {
    link: { title: "", content: "", meta: "", url: "https://example.com" },
    project: { title: "New Project", content: "Next.js, React", meta: "2026", url: "" },
    text: { title: "About", content: "Write something about yourself.", meta: "", url: "" },
    youtube: { title: "", content: "", meta: "", url: "" },
    image: { title: "New Image", content: "Image caption", meta: "", url: "" },
    links: {
        title: "Find me online",
        content: "|https://github.com/\n|https://www.linkedin.com/",
        meta: "",
        url: "",
    },
};

export const BLOCK_FIELDS = {
    link: {
        urlFirst: true,
        url: "Paste a link",
        title: "Title (optional, auto from the link)",
        content: "Description (optional)",
    },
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
    links: { editor: "links" },
};

export const PROJECT_COLORS = ["#E8E6FF", "#FFE9D6", "#D6F5E6", "#FFF1B8", "#FFD9E4"];

export const SAMPLE_BLOCKS = [
    { type: "project", title: "TaskFlow — Project Tracker", content: "React, Node.js", meta: "2025", url: "" },
    { type: "project", title: "Inventory API — Spring Boot", content: "Java, MySQL", meta: "2024", url: "" },
    { type: "project", title: "BookLink — Booking System", content: "PHP, MySQL", meta: "2023", url: "" },
    { type: "youtube", title: "How I built a REST API in 30 minutes", content: "", meta: "12k views · 3 months ago", url: "" },
    {
        type: "links",
        title: "Contact Links",
        content: "GitHub | https://github.com\nLinkedIn | https://www.linkedin.com\nEmail | you@example.com",
        meta: "",
        url: "",
    },
];

export const BLOCK_LIMITS = { title: 200, content: 2000, meta: 50, url: 500 };

export const PROFILE_LIMITS = { name: 80, bio: 120, status: 40, location: 60, contact: 200 };

export const MAX_BLOCKS = 30;