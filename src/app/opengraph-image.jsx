import { ImageResponse } from "next/og";
import { SITE_DOMAIN, SITE_NAME } from "@/data/siteData";

export const alt = "Klickt · One link for everything you build";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#111111";
const MUTED = "#6b6b6e";
const LINE = "#e8e6e1";
const MARK = "linear-gradient(to bottom, transparent 62%, #ffe55c 62%, #ffe55c 92%, transparent 92%)";
const LINK_LABELS = ["GitHub", "LinkedIn", "Email"];

/*
 * DOCU: Build the share card shown when the landing page link is pasted in chats and social apps
 * Static, so it is rendered once at build time. The phone is drawn with plain shapes.
 * @returns {ImageResponse} - 1200x630 PNG
 *
 */
export default function Image() {
    const linkRows = LINK_LABELS.map((label) => (
        <div
            key={label}
            style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                height: 62,
                padding: "0 14px",
                border: `2px solid ${LINE}`,
                borderRadius: 16,
            }}
        >
            <div style={{ display: "flex", width: 36, height: 36, borderRadius: 10, background: "#f6f5f2" }} />
            <div style={{ display: "flex", fontSize: 20, fontWeight: 600, color: INK }}>{label}</div>
        </div>
    ));

    return new ImageResponse(
        (
            <div
                style={{
                    position: "relative",
                    display: "flex",
                    width: "100%",
                    height: "100%",
                    background: "#f6f5f2",
                    color: INK,
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        width: 700,
                        height: "100%",
                        padding: "72px 0 64px 80px",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 48,
                                height: 48,
                                borderRadius: 14,
                                background: INK,
                                color: "#ffffff",
                                fontSize: 26,
                                fontWeight: 700,
                            }}
                        >
                            K
                        </div>
                        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: -1 }}>
                            {SITE_NAME}
                        </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 700, lineHeight: 1.02, letterSpacing: -4 }}>
                        <div style={{ display: "flex" }}>One link for</div>
                        <div style={{ display: "flex", alignSelf: "flex-start", backgroundImage: MARK }}>everything</div>
                        <div style={{ display: "flex" }}>you build.</div>
                    </div>

                    <div style={{ display: "flex", color: MUTED, fontSize: 28 }}>{`${SITE_DOMAIN}/yourname`}</div>
                </div>

                <div
                    style={{
                        position: "absolute",
                        top: 64,
                        left: 770,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: 360,
                        height: 640,
                        padding: "52px 22px 0",
                        border: "12px solid #000000",
                        borderRadius: 54,
                        background: "#ffffff",
                        boxShadow: "0 24px 70px rgba(0, 0, 0, 0.18)",
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 92,
                            display: "flex",
                            width: 112,
                            height: 26,
                            borderRadius: "0 0 14px 14px",
                            background: "#000000",
                        }}
                    />

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 84,
                            height: 84,
                            borderRadius: 42,
                            background: INK,
                            color: "#ffffff",
                            fontSize: 28,
                            fontWeight: 700,
                        }}
                    >
                        MR
                    </div>

                    <div style={{ display: "flex", marginTop: 16, fontSize: 32, fontWeight: 700, letterSpacing: -1 }}>
                        Mika Reyes
                    </div>

                    <div style={{ display: "flex", marginTop: 8, color: MUTED, fontSize: 16, textAlign: "center" }}>
                        Full-stack developer.
                    </div>

                    <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                        <div
                            style={{
                                display: "flex",
                                padding: "6px 14px",
                                border: `2px solid ${LINE}`,
                                borderRadius: 9999,
                                fontSize: 13,
                                fontWeight: 600,
                            }}
                        >
                            OPEN TO WORK
                        </div>
                        <div
                            style={{
                                display: "flex",
                                padding: "6px 14px",
                                borderRadius: 9999,
                                background: INK,
                                color: "#ffffff",
                                fontSize: 13,
                                fontWeight: 600,
                            }}
                        >
                            Philippines
                        </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", marginTop: 28 }}>
                        {linkRows}
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}