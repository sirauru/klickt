import UserMenu from "./UserMenu";
import Icon from "@/components/ui/Icon";
import { NAV_ITEMS, SITE_NAME } from "@/data/siteData";
import "./Topbar.css";

const CURRENT_VIEW = "dashboard";

function Topbar({ isPublished, publishState, pageHref, onPublish, onCopyLink, onUnpublish, onDeleteAccount }) {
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
        <span
            key={item.key}
            className={`nav-item ${item.enabled ? "" : "nav-item--soon"}`}
            data-tip={item.enabled ? undefined : "Not available yet"}
        >
            <button
                type="button"
                disabled={!item.enabled}
                className={`nav-button ${item.key === CURRENT_VIEW ? "nav-button--active" : ""}`}
                aria-current={item.key === CURRENT_VIEW ? "page" : undefined}
                aria-label={item.enabled ? undefined : `${item.key}, not available yet`}
            >
                {item.key}
                {!item.enabled && <span className="nav-button__soon">Soon</span>}
            </button>
        </span>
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

                    <UserMenu
                        pageHref={pageHref}
                        isPublished={isPublished}
                        onUnpublish={onUnpublish}
                        onDeleteAccount={onDeleteAccount}
                    />
                </div>
            </div>
        </header>
    );
}

export default Topbar;