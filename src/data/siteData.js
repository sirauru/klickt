export const SITE_NAME = "Klickt";
export const SITE_DOMAIN = "klickt.com";

export const NAV_ITEMS = ["dashboard", "analytics", "settings"];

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
    { label: "Link", icon: "↗", type: "link" },
    { label: "Project", icon: "◧", type: "project" },
    { label: "Text", icon: "T", type: "text" },
    { label: "YouTube", icon: "▶", type: "youtube" },
    { label: "Image", icon: "◫", type: "image" },
];

export const BLOCK_ICONS = {
    project: "◧",
    youtube: "▶",
    links: "↗",
    link: "↗",
    image: "◫",
    text: "T",
};

export const BLOCK_DEFAULTS = {
    link: { title: "New Link", content: "https://example.com", meta: "" },
    project: { title: "New Project", content: "Next.js, React", meta: "2026" },
    text: { title: "About", content: "Write something about yourself.", meta: "" },
    youtube: { title: "New Video", content: "0 views · just now", meta: "" },
    image: { title: "New Image", content: "Image caption", meta: "" },
    links: { title: "New Links", content: "GitHub, LinkedIn", meta: "" },
};

export const BLOCK_FIELDS = {
    link: { content: "URL", meta: null },
    project: { content: "Tags (comma separated)", meta: "Year" },
    text: { content: "Text", meta: null },
    youtube: { content: "Details", meta: null },
    image: { content: "Caption", meta: null },
    links: { content: "Links (comma separated)", meta: null },
};

export const PROJECT_COLORS = ["#E8E6FF", "#FFE9D6", "#D6F5E6", "#FFF1B8", "#FFD9E4"];

export const INITIAL_BLOCKS = [
    { id: "1", type: "project", title: "TaskFlow — Project Tracker", content: "React, Node.js", meta: "2025" },
    { id: "2", type: "project", title: "Inventory API — Spring Boot", content: "Java, MySQL", meta: "2024" },
    { id: "3", type: "project", title: "BookLink — Booking System", content: "PHP, MySQL", meta: "2023" },
    { id: "4", type: "youtube", title: "How I built a REST API in 30 minutes", content: "12k views · 3 months ago", meta: "" },
    { id: "5", type: "links", title: "Contact Links", content: "GitHub, LinkedIn, Email", meta: "" },
];