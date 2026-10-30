import PropTypes from "prop-types";

/*
 * DOCU: Render a card as a real link on the public page, or as plain content in the editor preview
 * A card without a link renders as plain content on the public page too.
 * @param {string} className - Card class
 * @param {string} href - Safe link. Used on the public page only.
 * @param {boolean} isLive - True on the public page
 *
 */
function ActionTarget({ className, href, isLive, children }) {
    if (isLive && href) {
        return (
            <a
                className={className}
                href={href}
                {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            >
                {children}
            </a>
        );
    }

    return <div className={className}>{children}</div>;
}

ActionTarget.propTypes = {
    className: PropTypes.string.isRequired,
    href: PropTypes.string,
    isLive: PropTypes.bool,
    children: PropTypes.node.isRequired,
};

export default ActionTarget;