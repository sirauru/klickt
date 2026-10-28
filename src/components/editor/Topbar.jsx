import PropTypes from "prop-types";
import { NAV_ITEMS, SITE_NAME } from "@/data/siteData";
import "./Topbar.css";

function Topbar({ activeView, isPublished, isPreviewOpen, onNavChange, onTogglePreview, onPublish }) {
    const navButtons = NAV_ITEMS.map((item) => (
        <button
            key={item}
            type="button"
            className={`nav-button ${activeView === item ? "nav-button--active" : ""}`}
            onClick={() => onNavChange(item)}
        >
            {item}
        </button>
    ));

    return (
        <header className="topbar">
            <div className="topbar__inner">
                <div className="topbar__left">
                    <div className="brand">
                        <span className="brand__logo">K</span>
                        <span className="brand__name">{SITE_NAME}</span>
                        {isPublished && (
                            <span className="live-badge">
                                <span className="live-badge__dot"></span> Live
                            </span>
                        )}
                    </div>

                    <nav className="topbar__nav">{navButtons}</nav>
                </div>

                <div className="topbar__actions">
                    <button
                        type="button"
                        className={`preview-button ${isPreviewOpen ? "preview-button--active" : ""}`}
                        onClick={onTogglePreview}
                    >
                        <span className="preview-button__label preview-button__label--wide">
                            {isPreviewOpen ? "Close Preview" : "Preview"}
                        </span>
                        <span className="preview-button__label preview-button__label--narrow">Preview</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    </button>

                    <button
                        type="button"
                        className={`publish-button ${isPublished ? "publish-button--done" : ""}`}
                        onClick={onPublish}
                    >
                        {isPublished ? "Published ✓" : "Publish"}
                    </button>
                </div>
            </div>
        </header>
    );
}

Topbar.propTypes = {
    activeView: PropTypes.string.isRequired,
    isPublished: PropTypes.bool.isRequired,
    isPreviewOpen: PropTypes.bool.isRequired,
    onNavChange: PropTypes.func.isRequired,
    onTogglePreview: PropTypes.func.isRequired,
    onPublish: PropTypes.func.isRequired,
};

export default Topbar;