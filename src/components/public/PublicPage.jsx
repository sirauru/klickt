import Link from "next/link";
import PropTypes from "prop-types";
import PreviewHero from "@/components/editor/PreviewHero";
import PreviewBlocks from "@/components/editor/PreviewBlocks";
import PreviewContact from "@/components/editor/PreviewContact";
import { SITE_NAME, THEMES } from "@/data/siteData";
import "./PublicPage.css";

function PublicPage({ page, username }) {
    const theme = THEMES[page.themeKey] || THEMES.minimal;

    const style = {
        backgroundColor: theme.bg,
        color: theme.text,
        "--frame-bg": theme.bg,
        "--frame-accent": theme.accent,
        "--frame-badge-text": theme.badgeText,
    };

    return (
        <div className="public" data-theme={page.themeKey} style={style}>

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
                        Made with <Link href="/signup">{SITE_NAME}</Link>
                    </footer>
                </div>
            </main>
        </div>
    );
}

PublicPage.propTypes = {
    page: PropTypes.shape({
        displayName: PropTypes.string.isRequired,
        bio: PropTypes.string.isRequired,
        status: PropTypes.string.isRequired,
        location: PropTypes.string.isRequired,
        avatarPath: PropTypes.string,
        contact: PropTypes.string,
        themeKey: PropTypes.string.isRequired,
        blocks: PropTypes.array.isRequired,
    }).isRequired,
    username: PropTypes.string.isRequired,
};

export default PublicPage;