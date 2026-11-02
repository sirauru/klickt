import {
    siApplemusic,
    siBandcamp,
    siBattledotnet,
    siBehance,
    siBluesky,
    siBuymeacoffee,
    siDevdotto,
    siDiscord,
    siDribbble,
    siEpicgames,
    siEtsy,
    siFacebook,
    siFaceit,
    siFigma,
    siFiverr,
    siFortnite,
    siGamejolt,
    siGithub,
    siGitlab,
    siGoogledrive,
    siGumroad,
    siHashnode,
    siInstagram,
    siItchdotio,
    siKaggle,
    siKick,
    siKofi,
    siLeagueoflegends,
    siLeetcode,
    siMastodon,
    siMedium,
    siMessenger,
    siNotion,
    siObsstudio,
    siPatreon,
    siPaypal,
    siPinterest,
    siPlaystation,
    siReddit,
    siRiotgames,
    siRoblox,
    siRumble,
    siSnapchat,
    siSoundcloud,
    siSpotify,
    siStackoverflow,
    siSteam,
    siSubstack,
    siTelegram,
    siThreads,
    siTiktok,
    siTwitch,
    siUpwork,
    siValorant,
    siViber,
    siVimeo,
    siWhatsapp,
    siX,
    siYoutube,
} from "simple-icons";

export const ICON_GROUPS = [
    { id: "social", label: "Social" },
    { id: "media", label: "Video and music" },
    { id: "creator", label: "Creator and shop" },
    { id: "games", label: "Games" },
    { id: "work", label: "Work and code" },
    { id: "general", label: "General" },
];

/* Brands drawn with a gradient instead of one color. Stops run from bottom left to top right. */
const GRADIENTS = {
    instagram: [
        ["0", "#FEDA75"],
        ["0.25", "#FA7E1E"],
        ["0.5", "#D62976"],
        ["0.75", "#962FBF"],
        ["1", "#4F5BD5"],
    ],
};

/*
 * DOCU: Pick the brand color of an icon
 * Near black and near white brands return "", so the icon follows the text color of the page.
 * That keeps them visible on both light and dark themes.
 * @param {string} hex - Six digit hex without the #
 * @returns {string} - Color such as "#0866FF", or "" for the text color
 *
 */
const getBrandColor = (hex) => {
    if (!hex) {
        return "";
    }

    const [red, green, blue] = [0, 2, 4].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
    const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;

    return luminance < 0.12 || luminance > 0.85 ? "" : `#${hex}`;
};

/* LinkedIn is not in simple-icons any more, so its mark is kept here. */
const LINKEDIN_ICON = {
    hex: "0A66C2",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};

/*
 * DOCU: Build a brand icon entry
 * @param {string} key - Saved key, never changes
 * @param {string} label - Name shown to the user
 * @param {string} group - Group id from ICON_GROUPS
 * @param {Object} icon - simple-icons object with a 24x24 path
 * @param {string[]} domains - Domains that pick this icon automatically
 * @returns {Object} - Icon entry
 *
 */
const brand = (key, label, group, icon, domains = []) => ({
    key,
    label,
    group,
    kind: "brand",
    path: icon.path,
    color: getBrandColor(icon.hex),
    gradient: GRADIENTS[key] || null,
    domains,
});

/*
 * DOCU: Build a line icon entry that uses a shape from the Icon component
 * @param {string} key - Saved key, never changes
 * @param {string} label - Name shown to the user
 * @param {string} group - Group id from ICON_GROUPS
 * @param {string} name - Shape name in the Icon component
 * @returns {Object} - Icon entry
 *
 */
const line = (key, label, group, name) => ({ key, label, group, kind: "line", name, domains: [] });

export const ICON_LIST = [
    brand("facebook", "Facebook", "social", siFacebook, ["facebook.com", "fb.com", "fb.me", "fb.watch"]),
    brand("instagram", "Instagram", "social", siInstagram, ["instagram.com", "instagr.am"]),
    brand("tiktok", "TikTok", "social", siTiktok, ["tiktok.com"]),
    brand("x", "X", "social", siX, ["x.com", "twitter.com"]),
    brand("threads", "Threads", "social", siThreads, ["threads.net", "threads.com"]),
    brand("snapchat", "Snapchat", "social", siSnapchat, ["snapchat.com"]),
    brand("pinterest", "Pinterest", "social", siPinterest, ["pinterest.com", "pin.it"]),
    brand("reddit", "Reddit", "social", siReddit, ["reddit.com", "redd.it"]),
    brand("bluesky", "Bluesky", "social", siBluesky, ["bsky.app"]),
    brand("mastodon", "Mastodon", "social", siMastodon),
    brand("messenger", "Messenger", "social", siMessenger, ["m.me", "messenger.com"]),
    brand("telegram", "Telegram", "social", siTelegram, ["t.me", "telegram.me", "telegram.org"]),
    brand("whatsapp", "WhatsApp", "social", siWhatsapp, ["wa.me", "whatsapp.com"]),
    brand("viber", "Viber", "social", siViber, ["viber.com"]),
    brand("discord", "Discord", "social", siDiscord, ["discord.gg", "discord.com", "discordapp.com"]),

    brand("youtube", "YouTube", "media", siYoutube, ["youtube.com", "youtu.be"]),
    brand("twitch", "Twitch", "media", siTwitch, ["twitch.tv"]),
    brand("kick", "Kick", "media", siKick, ["kick.com"]),
    brand("vimeo", "Vimeo", "media", siVimeo, ["vimeo.com"]),
    brand("rumble", "Rumble", "media", siRumble, ["rumble.com"]),
    brand("spotify", "Spotify", "media", siSpotify, ["spotify.com"]),
    brand("soundcloud", "SoundCloud", "media", siSoundcloud, ["soundcloud.com"]),
    brand("applemusic", "Apple Music", "media", siApplemusic, ["music.apple.com"]),
    brand("bandcamp", "Bandcamp", "media", siBandcamp, ["bandcamp.com"]),

    brand("patreon", "Patreon", "creator", siPatreon, ["patreon.com"]),
    brand("kofi", "Ko-fi", "creator", siKofi, ["ko-fi.com"]),
    brand("buymeacoffee", "Buy Me a Coffee", "creator", siBuymeacoffee, ["buymeacoffee.com"]),
    brand("paypal", "PayPal", "creator", siPaypal, ["paypal.com", "paypal.me"]),
    brand("gumroad", "Gumroad", "creator", siGumroad, ["gumroad.com"]),
    brand("etsy", "Etsy", "creator", siEtsy, ["etsy.com"]),
    brand("substack", "Substack", "creator", siSubstack, ["substack.com"]),

    brand("steam", "Steam", "games", siSteam, ["steampowered.com", "steamcommunity.com"]),
    brand("epicgames", "Epic Games", "games", siEpicgames, ["epicgames.com"]),
    brand("playstation", "PlayStation", "games", siPlaystation, ["playstation.com"]),
    brand("riotgames", "Riot Games", "games", siRiotgames, ["riotgames.com"]),
    brand("battlenet", "Battle.net", "games", siBattledotnet, ["battle.net"]),
    brand("roblox", "Roblox", "games", siRoblox, ["roblox.com"]),
    brand("valorant", "Valorant", "games", siValorant, ["playvalorant.com"]),
    brand("leagueoflegends", "League of Legends", "games", siLeagueoflegends, ["leagueoflegends.com"]),
    brand("fortnite", "Fortnite", "games", siFortnite, ["fortnite.com"]),
    brand("itch", "itch.io", "games", siItchdotio, ["itch.io"]),
    brand("gamejolt", "Game Jolt", "games", siGamejolt, ["gamejolt.com"]),
    brand("faceit", "FACEIT", "games", siFaceit, ["faceit.com"]),
    brand("obs", "OBS Studio", "games", siObsstudio, ["obsproject.com"]),
    line("gamepad", "Gamepad", "games", "gamepad"),

    brand("github", "GitHub", "work", siGithub, ["github.com"]),
    brand("gitlab", "GitLab", "work", siGitlab, ["gitlab.com"]),
    brand("linkedin", "LinkedIn", "work", LINKEDIN_ICON, ["linkedin.com", "lnkd.in"]),
    brand("behance", "Behance", "work", siBehance, ["behance.net"]),
    brand("dribbble", "Dribbble", "work", siDribbble, ["dribbble.com"]),
    brand("figma", "Figma", "work", siFigma, ["figma.com"]),
    brand("medium", "Medium", "work", siMedium, ["medium.com"]),
    brand("devto", "DEV", "work", siDevdotto, ["dev.to"]),
    brand("hashnode", "Hashnode", "work", siHashnode, ["hashnode.com", "hashnode.dev"]),
    brand("stackoverflow", "Stack Overflow", "work", siStackoverflow, ["stackoverflow.com"]),
    brand("leetcode", "LeetCode", "work", siLeetcode, ["leetcode.com"]),
    brand("kaggle", "Kaggle", "work", siKaggle, ["kaggle.com"]),
    brand("notion", "Notion", "work", siNotion, ["notion.so", "notion.site"]),
    brand("googledrive", "Google Drive", "work", siGoogledrive, ["drive.google.com"]),
    brand("upwork", "Upwork", "work", siUpwork, ["upwork.com"]),
    brand("fiverr", "Fiverr", "work", siFiverr, ["fiverr.com"]),
    line("briefcase", "Work", "work", "briefcase"),
    line("graduation", "Education", "work", "graduation-cap"),
    line("code", "Code", "work", "code"),

    line("link", "Link", "general", "link"),
    line("mail", "Email", "general", "mail"),
    line("phone", "Phone", "general", "phone"),
    line("globe", "Website", "general", "globe"),
    line("calendar", "Booking", "general", "calendar"),
    line("map-pin", "Location", "general", "map-pin"),
    line("message", "Chat", "general", "message-circle"),
    line("file", "Resume", "general", "file-text"),
    line("shop", "Shop", "general", "shopping-bag"),
    line("coffee", "Coffee", "general", "coffee"),
    line("music", "Music", "general", "music"),
    line("mic", "Podcast", "general", "mic"),
    line("award", "Award", "general", "award"),
    line("star", "Star", "general", "star"),
];

export const ICON_MAP = Object.fromEntries(ICON_LIST.map((icon) => [icon.key, icon]));