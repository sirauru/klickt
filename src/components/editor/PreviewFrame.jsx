import PropTypes from "prop-types";
import PreviewHero from "./PreviewHero";
import PreviewBlocks from "./PreviewBlocks";
import PreviewContact from "./PreviewContact";
import { SITE_NAME } from "@/data/siteData";
import { getThemeStyle } from "@/lib/themeStyle";
import "./ThemeScope.css";
import "./PreviewFrame.css";

function PreviewFrame({
    device,
    themeKey,
    theme,
    displayName,
    bio,
    status,
    location,
    avatarPath,
    contact,
    blocks,
}) {
    const isMobile = device === "mobile";

    return (
        <div
            className={`preview-frame theme-scope ${isMobile ? "preview-frame--mobile" : "preview-frame--desktop"}`}
            data-theme={themeKey}
            style={getThemeStyle(theme)}
        >
            {isMobile && <span className="preview-frame__notch"></span>}

            <div className={`preview-frame__content ${isMobile ? "preview-frame__content--mobile" : ""}`}>
                <PreviewHero
                    displayName={displayName}
                    bio={bio}
                    status={status}
                    location={location}
                    avatarPath={avatarPath}
                />

                <div className="preview-frame__body">
                    <PreviewContact contact={contact} />

                    <PreviewBlocks blocks={blocks} />

                    <footer className="preview-footer">
                        <p className="preview-footer__text">
                            Made with <span className="preview-footer__brand">{SITE_NAME}</span>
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
    theme: PropTypes.object.isRequired,
    displayName: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    status: PropTypes.string,
    location: PropTypes.string,
    avatarPath: PropTypes.string,
    contact: PropTypes.string,
    blocks: PropTypes.array.isRequired,
};

export default PreviewFrame;