import { SITE_DOMAIN, SUPPORT_EMAIL } from "./siteData";

/*
 * Each section body is a list. A string is a paragraph. An array inside is a bullet list.
 */

export const PRIVACY = {
    title: "Privacy Policy",
    intro: "This page explains what Klickt stores, what becomes public, and who handles the data.",
    sections: [
        {
            heading: "What Klickt collects",
            body: [
                [
                    "Account details: name and email from sign-up or Google sign-in. Passwords for email sign-up are stored in hashed form by the sign-in service.",
                    "Page content: display name, bio, status, location, links, text, and everything else typed into blocks.",
                    "Uploads: profile photos, block images, and PDF files.",
                    "Technical data: sign-in cookies, plus standard server logs such as IP address kept by the hosting provider.",
                ],
            ],
        },
        {
            heading: "What is public",
            body: [
                "A published page is visible to anyone with the link and may appear in search engines. This includes the name, bio, photo, links, and uploaded images shown on it.",
                "Uploaded PDF files open for anyone who has the file address. The address is not listed in the sitemap and is blocked for search crawlers, but the file has no password.",
                "Unpublishing turns the page into Page not found. Direct file addresses keep working until the file is removed from its block.",
            ],
        },
        {
            heading: "How the data is used",
            body: [
                "Data is used to run the service: sign in, save pages, and show published pages. Klickt does not sell personal data and does not run ads or third-party analytics.",
            ],
        },
        {
            heading: "Services behind Klickt",
            body: [
                [
                    "Supabase: sign-in, database, and file storage.",
                    "Vercel: hosting.",
                    "Google: optional sign-in with a Google account.",
                    "YouTube: pages with a video block load the video thumbnail from YouTube servers when viewed, and the player loads when played.",
                ],
            ],
        },
        {
            heading: "Cookies",
            body: ["Cookies are used to keep account holders signed in. Klickt sets no advertising cookies."],
        },
        {
            heading: "Images and file metadata",
            body: [
                "Images are resized and re-encoded in the browser before upload, which removes EXIF data such as GPS location.",
                "PDF files are stored as uploaded. They may carry author or editing details inside the file, so check the file before upload.",
            ],
        },
        {
            heading: "Keeping and deleting data",
            body: [
                "Data is kept while the account exists. Removing a block or replacing a file deletes the stored file.",
                `To delete an account, email ${SUPPORT_EMAIL} from the account email. The account, page content, and uploaded files are deleted on request.`,
            ],
        },
        {
            heading: "Children",
            body: ["Klickt is not directed to children under 13."],
        },
        {
            heading: "Changes and contact",
            body: [
                "Updates to this page are posted here with a new date.",
                `Questions go to ${SUPPORT_EMAIL}. The page address is ${SITE_DOMAIN}/privacy.`,
            ],
        },
    ],
};

export const TERMS = {
    title: "Terms of Use",
    intro: "These terms apply to anyone who creates a Klickt account or publishes a page.",
    sections: [
        {
            heading: "Using Klickt",
            body: [
                "An account is needed to create a page. Account details must be accurate. The account holder is responsible for the account and for everything published through it.",
            ],
        },
        {
            heading: "Content",
            body: [
                "The account holder keeps ownership of the content added to a page. Klickt is allowed to store, process, and show that content, as needed to run the service.",
                "Only content that the account holder has the right to use may be added, including text, images, links, and files.",
            ],
        },
        {
            heading: "Not allowed",
            body: [
                [
                    "Illegal content or links to it.",
                    "Harassment, threats, hate, or content that targets a person or group.",
                    "Sexual content involving minors, or any sexually explicit content.",
                    "Malware, phishing, scams, or links that try to steal data.",
                    "Pretending to be another person or brand.",
                    "Private information about other people without their consent.",
                    "Content that infringes copyright or other rights.",
                    "Abuse of the service, such as bulk sign-ups or attempts to break it.",
                ],
            ],
        },
        {
            heading: "Public pages and files",
            body: [
                "A published page and its links are public. PDF files can be opened by anyone who has the file address. Files with private details must not be uploaded.",
            ],
        },
        {
            heading: "Removal and suspension",
            body: [
                "Content that breaks these terms may be removed, and accounts may be suspended or closed. Reports go through the Support page.",
            ],
        },
        {
            heading: "Availability",
            body: [
                "Klickt is provided as is, without a guarantee that it is always available or free of errors. Features may change or end. A copy of important files should be kept elsewhere.",
                "To the extent the law allows, Klickt is not liable for losses from using the service or from lost content.",
            ],
        },
        {
            heading: "Ending use",
            body: [
                `A page can be unpublished at any time. Account deletion is requested by email to ${SUPPORT_EMAIL}.`,
            ],
        },
        {
            heading: "Changes",
            body: [
                "These terms may change. The new version is posted on this page with a new date. Continued use means the new version is accepted.",
            ],
        },
    ],
};

export const SUPPORT = {
    title: "Support",
    intro: "Help with accounts, pages, uploads, and reports.",
    sections: [
        {
            heading: "Cannot log in",
            body: [
                "A new email account must be confirmed from the email Klickt sends. Accounts made with Google must use Continue with Google. If neither applies, send an email with the account address.",
            ],
        },
        {
            heading: "Page link shows Page not found",
            body: [
                "The page must be published. The link is the username, such as " + SITE_DOMAIN + "/yourname. Sample blocks and empty blocks stay hidden on the live page until filled in.",
            ],
        },
        {
            heading: "Username is taken or not accepted",
            body: [
                "Usernames use lowercase letters, numbers, and dashes, from 3 to 30 characters. Some names are reserved for the site, such as login, admin, and support.",
            ],
        },
        {
            heading: "Upload fails",
            body: [
                "Images must be PNG, JPG, or WebP under 10 MB. PDF files must be real PDFs under 5 MB.",
            ],
        },
        {
            heading: "Delete an account",
            body: [
                "Send an email from the account address. The account, page, and uploaded files are deleted on request.",
            ],
        },
        {
            id: "report",
            heading: "Report a page",
            body: [
                "Send an email with the page address and the reason, such as impersonation, harmful content, or copyright. Reported content that breaks the Terms of Use is removed.",
            ],
        },
    ],
};