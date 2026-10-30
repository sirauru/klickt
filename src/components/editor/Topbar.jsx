import PropTypes from "prop-types";
import UserMenu from "./UserMenu";
import Icon from "@/components/ui/Icon";
import { NAV_ITEMS, SITE_NAME } from "@/data/siteData";
import "./Topbar.css";

const CURRENT_VIEW = "dashboard";

function Topbar({ isPublished, publishState, pageHref, onPublish, onCopyLink, onUnpublish }) {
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
            key={item.key}
            type="button"
            disabled={!item.enabled}
            className={`nav-button ${item.key === CURRENT_VIEW ? "nav-button--active" : ""}`}
            aria-current={item.key === CURRENT_VIEW ? "page" : undefined}
            title={item.enabled ? undefined : "Coming soon"}
        >
            {item.key}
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
    isPublished: PropTypes.bool.isRequired,
    publishState: PropTypes.string.isRequired,
    pageHref: PropTypes.string,
    onPublish: PropTypes.func.isRequired,
    onCopyLink: PropTypes.func.isRequired,
    onUnpublish: PropTypes.func.isRequired,
};

export default Topbar;