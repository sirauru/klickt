import { ImageResponse } from "next/og";
import { SITE_DOMAIN, THEMES } from "@/data/siteData";
import { getInitials } from "@/lib/getInitials";
import { getPublicPage } from "@/lib/getPublicPage";

export const alt = "Klickt page";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/*
 * DOCU: Build the share card shown when a page link is pasted in chats and social apps
 * Uses the page theme colors, the name, the bio, and the page address.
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
    const name = page ? page.displayName || username : "Klickt";
    const bio = page ? page.bio : "";
    const nameSize = name.length > 34 ? 56 : name.length > 20 ? 72 : 88;

    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    width: "100%",
                    height: "100%",
                    padding: 80,
                    background: theme.bg,
                    color: theme.text,
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 112,
                            height: 112,
                            borderRadius: 56,
                            background: theme.accent,
                            color: theme.badgeText,
                            fontSize: 44,
                            fontWeight: 700,
                        }}
                    >
                        {getInitials(name)}
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 20, maxHeight: 300, overflow: "hidden" }}>
                    <div style={{ display: "flex", fontSize: nameSize, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
                        {name}
                    </div>
                    {bio ? (
                        <div style={{ display: "flex", fontSize: 34, lineHeight: 1.35, opacity: 0.65 }}>{bio}</div>
                    ) : null}
                </div>

                <div style={{ display: "flex", fontSize: 30, opacity: 0.5 }}>{`${SITE_DOMAIN}/${username}`}</div>
            </div>
        ),
        { ...size }
    );
}