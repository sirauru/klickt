import PropTypes from "prop-types";

/*
 * DOCU: Render a card as a real link on the public page, or as a mock button in the editor
 * A card without a link on the public page renders as plain content.
 * @param {string} className - Card class
 * @param {string} href - Safe link. Used on the public page only.
 * @param {boolean} isLive - True on the public page
 * @param {Function} onClick - Mock click handler for the editor preview
 *
 */
function ActionTarget({ className, href, isLive, onClick, children }) {
    if (isLive) {
        return href ? (
            <a className={className} href={href} target="_blank" rel="noopener noreferrer">
                {children}
            </a>
        ) : (
            <div className={className}>{children}</div>
        );
    }

    return (
        <button type="button" className={className} onClick={onClick}>
            {children}
        </button>
    );
}

ActionTarget.propTypes = {
    className: PropTypes.string.isRequired,
    href: PropTypes.string,
    isLive: PropTypes.bool,
    onClick: PropTypes.func,
    children: PropTypes.node.isRequired,
};

export default ActionTarget;