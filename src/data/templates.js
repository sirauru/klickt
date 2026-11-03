/*
 * DOCU: Block builders that keep the template data short
 * Rows of a Socials block are written as "label|url|icon". Sample rows have no url on purpose,
 * so a template never links to a real person's account.
 */
const text = (title, content) => ({ type: "text", title, content, meta: "", url: "" });
const tags = (title, items) => ({ type: "tags", title, content: items.join(", "), meta: "", url: "" });
const project = (title, tagList, year) => ({ type: "project", title, content: tagList, meta: year, url: "" });
const video = (title) => ({ type: "youtube", title, content: "", meta: "", url: "" });
const image = (title, caption) => ({ type: "image", title, content: caption, meta: "", url: "" });
const list = (title, rows) => ({
    type: "list",
    title,
    content: rows.map(([label, detail]) => `${label}|${detail}`).join("\n"),
    meta: "",
    url: "",
});
const socials = (title, rows) => ({
    type: "links",
    title,
    content: rows.map(([label, icon]) => `${label}||${icon}`).join("\n"),
    meta: "",
    url: "",
});
const link = (title, url, icon, description) => ({
    type: "link",
    title,
    content: description,
    meta: icon,
    url,
});
const file = (title, description) => ({ type: "file", title, content: description, meta: "", url: "" });

export const TEMPLATES = [
    {
        id: "blank",
        name: "Blank",
        tagline: "Start from scratch.",
        themeKey: "minimal",
        blocks: [],
    },
    {
        id: "developer",
        name: "Developer",
        tagline: "Projects, skills, and where to find you.",
        themeKey: "minimal",
        blocks: [
            text(
                "About",
                "Full-stack developer building web apps with React and Node.js. I like clear code, small pull requests, and shipping things people actually use."
            ),
            tags("Skills", ["JavaScript", "React", "Next.js", "Node.js", "MySQL", "Git"]),
            project("Inventory Tracker", "React, Node.js, MySQL", "2025"),
            project("Booking System", "PHP, MySQL", "2024"),
            project("Weather Dashboard", "JavaScript, REST API", "2023"),
            socials("Find me online", [
                ["GitHub", "github"],
                ["LinkedIn", "linkedin"],
                ["Email", "mail"],
            ]),
        ],
    },
    {
        id: "streamer",
        name: "Streamer",
        tagline: "Live links, schedule, setup, and community.",
        themeKey: "dark",
        blocks: [
            socials("Watch me live", [
                ["Twitch", "twitch"],
                ["YouTube", "youtube"],
                ["Kick", "kick"],
            ]),
            video("Stream highlights"),
            list("Stream schedule", [
                ["Monday", "8 PM · Ranked grind"],
                ["Wednesday", "8 PM · Viewer games"],
                ["Friday", "9 PM · Variety night"],
                ["Sunday", "3 PM · Chill and chat"],
            ]),
            tags("Games I play", ["Valorant", "Minecraft", "Apex Legends", "Elden Ring", "Genshin Impact"]),
            list("My setup", [
                ["Mic", "USB condenser"],
                ["Camera", "1080p webcam"],
                ["Keyboard", "Mechanical, brown switches"],
                ["PC", "Ryzen 5, RTX 3060, 16 GB RAM"],
            ]),
            socials("Join the community", [
                ["Discord", "discord"],
                ["Steam", "steam"],
                ["TikTok", "tiktok"],
                ["Instagram", "instagram"],
            ]),
            link("Support the stream", "https://example.com/support", "kofi", "Every bit helps me stream more."),
        ],
    },
    {
        id: "creator",
        name: "Creator",
        tagline: "Videos, platforms, and brand inquiries.",
        themeKey: "pink",
        blocks: [
            video("Latest video"),
            socials("Follow me", [
                ["Instagram", "instagram"],
                ["TikTok", "tiktok"],
                ["YouTube", "youtube"],
                ["X", "x"],
            ]),
            tags("What I make", ["Tutorials", "Vlogs", "Reviews", "Behind the scenes"]),
            link("Join the newsletter", "https://example.com/newsletter", "mail", "A short note every Friday."),
            link("Shop my presets", "https://example.com/shop", "shop", "The presets and templates I use."),
            list("Work with me", [
                ["Brand partnerships", "Open for bookings"],
                ["Media kit", "Available on request"],
                ["Reply time", "Within 2 business days"],
            ]),
        ],
    },
    {
        id: "resume",
        name: "Resume",
        tagline: "Skills, experience, and a resume to download.",
        themeKey: "blue",
        blocks: [
            text(
                "Summary",
                "Dependable and quick to learn, with experience working in a team and dealing with people. Looking for a full-time role where I can grow and be useful from the first week."
            ),
            tags("Skills", ["Communication", "Teamwork", "Time management", "Problem solving", "MS Office", "Customer service"]),
            list("Experience", [
                ["Job title", "Company name · 2024 – Present"],
                ["Previous job title", "Company name · 2022 – 2024"],
                ["Internship or part-time", "Company name · 2021"],
            ]),
            list("Education", [
                ["Degree or course", "School name · 2018 – 2022"],
                ["High School Diploma", "School name · 2014 – 2018"],
            ]),
            list("Certificates", [
                ["Certificate name", "Issuer · 2024"],
                ["Training or seminar", "Issuer · 2023"],
            ]),
            file("Resume", "Download my resume as a PDF."),
            socials("Contact", [
                ["LinkedIn", "linkedin"],
                ["Email", "mail"],
                ["Phone", "phone"],
            ]),
        ],
    },
    {
        id: "freelancer",
        name: "Freelancer",
        tagline: "Services, process, and a way to book you.",
        themeKey: "green",
        blocks: [
            text(
                "About",
                "I help small businesses get online with simple, fast websites. Clear timelines, honest pricing, and one point of contact from start to launch."
            ),
            list("Services", [
                ["Landing page", "1 – 2 weeks"],
                ["Business website", "3 – 4 weeks"],
                ["Online store", "4 – 6 weeks"],
                ["Monthly care plan", "Cancel anytime"],
            ]),
            link("Book a free call", "https://example.com/book", "calendar", "15 minutes, no obligation."),
            image("Recent work", "A project I am proud of."),
            list("How it works", [
                ["1. Quick chat", "We talk about your goals"],
                ["2. Proposal", "Scope and price in writing"],
                ["3. Build", "Weekly progress updates"],
                ["4. Launch", "Handover and training"],
            ]),
            socials("Contact", [
                ["Messenger", "messenger"],
                ["WhatsApp", "whatsapp"],
                ["Facebook", "facebook"],
                ["Email", "mail"],
            ]),
        ],
    },
];