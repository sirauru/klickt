import PropTypes from "prop-types";
import PreviewHero from "./PreviewHero";
import PreviewBlocks from "./PreviewBlocks";
import PreviewContact from "./PreviewContact";
import { SITE_DOMAIN } from "@/data/siteData";
import "./PreviewFrame.css";

function PreviewFrame({ device, themeKey, theme, displayName, bio, status, location, avatarPath, contact, username, blocks }) {
    const isMobile = device === "mobile";

    const frameStyle = {
        backgroundColor: theme.bg,
        color: theme.text,
        "--frame-bg": theme.bg,
        "--frame-accent": theme.accent,
        "--frame-badge-text": theme.badgeText,
    };

    return (
        <div
            className={`preview-frame ${isMobile ? "preview-frame--mobile" : "preview-frame--desktop"}`}
            data-theme={themeKey}
            style={frameStyle}
        >
            {isMobile && <span className="preview-frame__notch"></span>}

            <div className={isMobile ? "preview-frame__content--mobile" : ""}>
                <PreviewHero displayName={displayName} bio={bio} status={status} location={location} avatarPath={avatarPath} />

                <div className="preview-frame__body">
                    <PreviewContact contact={contact} />

                    <PreviewBlocks blocks={blocks} />

                    <footer className="preview-footer">
                        <p className="preview-footer__text">
                            <span className="preview-footer__logo">K</span>
                            Made with {SITE_DOMAIN}/{username}
                        </p>
                    </footer>
                </div>
            </div>
        </div>
    );
}

PreviewFrame.propTypes = {
    device: PropTypes.string.isRequired,
    themeKey: PropTypes.string.isRequired,
    theme: PropTypes.shape({
        bg: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
        accent: PropTypes.string.isRequired,
        badgeText: PropTypes.string.isRequired,
    }).isRequired,
    displayName: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    status: PropTypes.string,
    location: PropTypes.string,
    avatarPath: PropTypes.string,
    contact: PropTypes.string,
    username: PropTypes.string.isRequired,
    blocks: PropTypes.array.isRequired,
};

export default PreviewFrame;