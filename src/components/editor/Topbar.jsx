import PropTypes from "prop-types";
import UserMenu from "./UserMenu";
import Icon from "@/components/ui/Icon";
import { NAV_ITEMS, SITE_NAME } from "@/data/siteData";
import "./Topbar.css";

function Topbar({
    activeView,
    isPublished,
    isPreviewOpen,
    publishState,
    pageHref,
    onNavChange,
    onTogglePreview,
    onPublish,
    onCopyLink,
    onUnpublish,
}) {
    const isPublishing = publishState === "publishing";
    const isCopied = publishState === "copied";

    let publishLabel = "Publish";
    let handlePublishClick = onPublish;

    if (isPublished) {
        publishLabel = isCopied ? "Link copied" : "Copy link";
        handlePublishClick = onCopyLink;
    } else if (isPublishing) {
        publishLabel = "Publishing...";
    }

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
                        <Icon name="eye" size={14} />
                    </button>

                    <button
                        type="button"
                        className={`publish-button ${isPublished ? "publish-button--done" : ""}`}
                        disabled={isPublishing}
                        aria-busy={isPublishing}
                        onClick={handlePublishClick}
                    >
                        {isPublishing && <span className="publish-button__spinner"></span>}
                        {isPublished && <Icon name={isCopied ? "check" : "link"} size={14} />}
                        {publishLabel}
                    </button>

                    <UserMenu pageHref={pageHref} isPublished={isPublished} onUnpublish={onUnpublish} />
                </div>
            </div>
        </header>
    );
}

Topbar.propTypes = {
    activeView: PropTypes.string.isRequired,
    isPublished: PropTypes.bool.isRequired,
    isPreviewOpen: PropTypes.bool.isRequired,
    publishState: PropTypes.string.isRequired,
    pageHref: PropTypes.string,
    onNavChange: PropTypes.func.isRequired,
    onTogglePreview: PropTypes.func.isRequired,
    onPublish: PropTypes.func.isRequired,
    onCopyLink: PropTypes.func.isRequired,
    onUnpublish: PropTypes.func.isRequired,
};

export default Topbar;