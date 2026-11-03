export const NAV_LINKS = [
    { label: "Blocks", href: "#blocks" },
    { label: "Templates", href: "#templates" },
    { label: "How it works", href: "#how" },
    { label: "FAQ", href: "#faq" },
];

export const SHOWCASE_PROFILES = {
    developer: {
        displayName: "Mika Reyes",
        bio: "Full-stack developer. React, Node, and a lot of small pull requests.",
        status: "Open to work",
        location: "Philippines · GMT+8",
    },
    streamer: {
        displayName: "NightOwl Jun",
        bio: "Ranked grind, viewer games, and late night chill.",
        status: "Live Fridays",
        location: "Philippines · GMT+8",
    },
    creator: {
        displayName: "Ana Cruz",
        bio: "Tutorials, vlogs, and the gear behind both.",
        status: "Open for brands",
        location: "Cebu · GMT+8",
    },
    resume: {
        displayName: "Paolo Santos",
        bio: "Fresh graduate looking for a full-time role. Quick learner, good with people.",
        status: "Available now",
        location: "La Union · GMT+8",
    },
    freelancer: {
        displayName: "Lia Mendoza",
        bio: "Simple, fast websites for small businesses.",
        status: "2 spots open",
        location: "Davao · GMT+8",
    },
};

export const HERO_TEMPLATE_ID = "streamer";

export const SHOWCASE_TEMPLATE_IDS = ["developer", "streamer", "creator", "resume", "freelancer"];

export const BLOCK_INFO = [
    {
        name: "Link",
        icon: "link",
        text: "One button to anywhere. Title and icon come from the address.",
    },
    {
        name: "Socials",
        icon: "share",
        text: "A row of profiles. Brand icons are picked from each address.",
    },
    {
        name: "Project",
        icon: "folder",
        text: "Thumbnail, tags, and year. The button reads View code or Watch demo based on the link.",
    },
    {
        name: "Text",
        icon: "type",
        text: "A short bio, a pitch, or anything that needs plain words.",
    },
    {
        name: "YouTube",
        icon: "youtube",
        text: "Paste a link. Title and channel fill in, and the video plays on the page.",
    },
    {
        name: "Image",
        icon: "image",
        text: "Upload once. Resized and compressed in the browser before it is saved.",
    },
    {
        name: "List",
        icon: "list",
        text: "Label and detail rows. Fits schedules, rates, gear, and education.",
    },
    {
        name: "Skills",
        icon: "tag",
        text: "Chips for tools, games, or topics.",
    },
    {
        name: "File",
        icon: "file-text",
        text: "Upload a PDF, such as a resume. It opens from the page in a new tab, so no hosting is needed.",
    },
];

export const STEPS = [
    {
        title: "Pick a start",
        text: "Choose a template or begin blank. Every template block is sample content, ready to overwrite.",
    },
    {
        title: "Edit beside the preview",
        text: "Add blocks, drag to reorder, switch the theme. The preview updates as typing happens, in mobile or desktop view.",
    },
    {
        title: "Publish",
        text: "One click saves the page, goes live, and copies the link to klickt.go-live.me/yourname.",
    },
];

export const DETAILS = [
    {
        title: "Auto-save",
        text: "Changes save on their own shortly after typing stops. No save button.",
    },
    {
        title: "Email that always works",
        text: "The email button opens Gmail, Outlook, or the default mail app, or copies the address. Phones with no mail app are covered.",
    },
    {
        title: "Samples stay private",
        text: "Template blocks stay off the live page until edited, so placeholder text never goes public.",
    },
    {
        title: "Photos lose their location",
        text: "Uploads are re-encoded in the browser, which strips EXIF data such as GPS coordinates.",
    },
    {
        title: "Link previews",
        text: "A pasted page link shows the name and bio on a card in chats and social apps.",
    },
    {
        title: "Unpublish anytime",
        text: "The page turns into Page not found. Content stays saved for the next publish.",
    },
];

export const FAQS = [
    {
        question: "Is Klickt free?",
        answer: "Free to start. Creating and publishing a page costs nothing right now.",
    },
    {
        question: "Is coding needed?",
        answer: "No. Pick a template, swap the text, add blocks, and publish. Everything is done in the editor.",
    },
    {
        question: "Can a custom domain be used?",
        answer: "Not yet. Every page lives at klickt.go-live.me/yourname.",
    },
    {
        question: "What happens after unpublishing?",
        answer: "The page turns into Page not found. The content stays saved, so publishing again brings it back.",
    },
    {
        question: "Who can open an uploaded PDF?",
        answer: "Anyone with the link. PDFs are public, so remove private details like a home address or phone number before uploading.",
    },
    {
        question: "Does the editor work on a phone?",
        answer: "Yes. On a phone the editor stacks above the preview. The resizable sidebar is for larger screens only.",
    },
    {
        question: "How is an account deleted?",
        answer: "Send an email from the account address, as written on the Support page. The account, page, and uploaded files are deleted on request.",
    },
];