import PropTypes from "prop-types";
import PreviewHero from "./PreviewHero";
import PreviewBlocks from "./PreviewBlocks";
import { SITE_DOMAIN } from "@/data/siteData";
import "./PreviewFrame.css";

function PreviewFrame({ device, themeKey, theme, displayName, bio, username, blocks, onNotify }) {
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
                <PreviewHero displayName={displayName} bio={bio} />

                <div className="preview-frame__body">
                    <div className="preview-actions">
                        <button
                            type="button"
                            className="preview-actions__main"
                            onClick={() => onNotify("Contact link clicked (mock)")}
                        >
                            <span>↗</span> Get in touch
                        </button>
                        <button
                            type="button"
                            className="preview-actions__social"
                            aria-label="X profile"
                            onClick={() => onNotify("X profile (mock)")}
                        >
                            𝕏
                        </button>
                        <button
                            type="button"
                            className="preview-actions__social"
                            aria-label="Instagram"
                            onClick={() => onNotify("Instagram (mock)")}
                        >
                            ◎
                        </button>
                    </div>

                    <PreviewBlocks blocks={blocks} onNotify={onNotify} />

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
    username: PropTypes.string.isRequired,
    blocks: PropTypes.array.isRequired,
    onNotify: PropTypes.func.isRequired,
};

export default PreviewFrame;