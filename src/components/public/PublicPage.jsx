import Link from "next/link";
import PreviewHero from "@/components/editor/PreviewHero";
import PreviewBlocks from "@/components/editor/PreviewBlocks";
import PreviewContact from "@/components/editor/PreviewContact";
import { SITE_NAME, THEMES } from "@/data/siteData";
import { getThemeStyle } from "@/lib/themeStyle";
import "@/components/editor/ThemeScope.css";
import "./PublicPage.css";

function PublicPage({ page }) {
    const theme = THEMES[page.themeKey] || THEMES.minimal;

    return (
        <div className="public theme-scope" data-theme={page.themeKey} style={getThemeStyle(theme)}>
            <main className="public__main">
                <PreviewHero
                    displayName={page.displayName}
                    bio={page.bio}
                    status={page.status}
                    location={page.location}
                    avatarPath={page.avatarPath}
                />

                <div className="public__body">
                    <PreviewContact contact={page.contact} isLive />

                    <PreviewBlocks blocks={page.blocks} isLive />

                    <footer className="public__footer">
                        Made with <Link href="/signup">{SITE_NAME}</Link> ·{" "}
                        <Link href="/support#report">Report</Link>
                    </footer>
                </div>
            </main>
        </div>
    );
}

export default PublicPage;