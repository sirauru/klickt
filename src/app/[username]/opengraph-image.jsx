import { ImageResponse } from "next/og";
import { SITE_DOMAIN, SITE_NAME, THEMES } from "@/data/siteData";
import { isBlockEmpty } from "@/lib/blockState";
import { getInitials } from "@/lib/getInitials";
import { getPublicPage } from "@/lib/getPublicPage";
import { guessLabel } from "@/lib/linkLabel";
import { parseLinks } from "@/lib/parseLinks";

export const alt = "Klickt page";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MAX_CARDS = 4;
const MAX_LABEL = 26;
const FALLBACK_LABELS = { youtube: "Video", file: "File", project: "Project", link: "Link" };

/*
 * DOCU: Collect the labels of the first link-like blocks for the cards on the share image
 * Socials rows count one by one. Link, project, video, and file blocks count once each.
 * @param {Array} blocks - Public blocks of the page
 * @returns {string[]} - Up to MAX_CARDS labels
 *
 */
const getCardLabels = (blocks) => {
    const labels = [];

    blocks.forEach((block) => {
        if (isBlockEmpty(block, true)) {
            return;
        }

        if (block.type === "links") {
            parseLinks(block.content).forEach((item) => {
                if (item.url) {
                    labels.push(item.label);
                }
            });
        } else if (FALLBACK_LABELS[block.type]) {
            const guessed = block.type === "link" ? guessLabel(block.url) : "";

            labels.push(block.title || guessed || FALLBACK_LABELS[block.type]);
        }
    });

    return labels.slice(0, MAX_CARDS).map((label) => (label.length > MAX_LABEL ? `${label.slice(0, MAX_LABEL - 1)}…` : label));
};

/*
 * DOCU: Build the share card shown when a page link is pasted in chats and social apps
 * Uses the page theme, the name, bio, status, location, and the first links of the page.
 * The avatar is drawn as initials because the image renderer cannot read WebP photos.
 * @param {Object} props - Route props with the params promise
 * @returns {Promise<ImageResponse>} - 1200x630 PNG
 *
 */
export default async function Image({ params }) {
    const { username } = await params;

    let page = null;

    try {
        page = await getPublicPage(username);
    } catch (error) {
        page = null;
    }

    const theme = THEMES[page ? page.themeKey : "minimal"] || THEMES.minimal;
    const name = page ? page.displayName || username : SITE_NAME;
    const bio = page ? page.bio : "";
    const status = page ? page.status : "";
    const location = page ? page.location : "";
    const labels = page ? getCardLabels(page.blocks) : [];
    const hasCards = labels.length > 0;

    const nameSize = hasCards
        ? name.length > 22 ? 56 : name.length > 14 ? 68 : 82
        : name.length > 34 ? 64 : name.length > 20 ? 84 : 104;
    const softLine = `${theme.text}26`;
    const ringWidth = parseInt(theme.ringWidth, 10) || 1;

    const pills = [status, location].filter(Boolean).map((text, index) => (
        <div
            key={text}
            style={{
                display: "flex",
                padding: "8px 20px",
                border: index === 0 ? `2px solid ${softLine}` : "none",
                borderRadius: 9999,
                background: index === 0 ? `${theme.text}0F` : theme.button,
                color: index === 0 ? theme.text : theme.onButton,
                fontSize: 24,
                fontWeight: 600,
            }}
        >
            {text}
        </div>
    ));

    const cards = labels.map((label, index) => (
        <div
            key={`${label}-${index}`}
            style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "24px 28px",
                border: `2px solid ${softLine}`,
                borderRadius: 26,
                background: theme.card,
                fontSize: 32,
                fontWeight: 600,
                letterSpacing: -1,
            }}
        >
            <div style={{ display: "flex", width: 20, height: 20, borderRadius: 10, background: theme.accent }} />
            <div style={{ display: "flex" }}>{label}</div>
        </div>
    ));

    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    width: "100%",
                    height: "100%",
                    padding: "72px 80px",
                    background: theme.bg,
                    color: theme.text,
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        flex: 1,
                        minWidth: 0,
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 128,
                                height: 128,
                                borderRadius: 64,
                                background: theme.avatar,
                                color: "#ffffff",
                                fontSize: 48,
                                fontWeight: 700,
                                boxShadow: `0 0 0 4px ${theme.bg}, 0 0 0 ${4 + ringWidth * 2}px ${theme.ring}`,
                            }}
                        >
                            {getInitials(name)}
                        </div>
                        {pills.length > 0 && <div style={{ display: "flex", gap: 10, marginLeft: 18 }}>{pills}</div>}
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 18, maxHeight: 280, overflow: "hidden" }}>
                        <div style={{ display: "flex", fontSize: nameSize, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3 }}>
                            {name}
                        </div>
                        {bio ? (
                            <div style={{ display: "flex", fontSize: 32, lineHeight: 1.35, opacity: 0.65 }}>{bio}</div>
                        ) : null}
                    </div>

                    <div style={{ display: "flex", fontSize: 28, opacity: 0.55 }}>{`${SITE_DOMAIN}/${username}`}</div>
                </div>

                {hasCards && (
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            gap: 16,
                            width: 400,
                            marginLeft: 56,
                        }}
                    >
                        {cards}
                    </div>
                )}
            </div>
        ),
        { ...size }
    );
}