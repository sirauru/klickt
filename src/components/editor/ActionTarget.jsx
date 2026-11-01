import PropTypes from "prop-types";
import MailLink from "@/components/ui/MailLink";

/*
 * DOCU: Render a card as a real link on the public page, or as plain content in the editor preview
 * Email links open a menu instead of a bare mailto link. A card without a link is plain content.
 * @param {string} className - Card class
 * @param {string} href - Safe link. Used on the public page only.
 * @param {boolean} isLive - True on the public page
 *
 */
function ActionTarget({ className, href, isLive, children }) {
    if (isLive && href) {
        if (href.startsWith("mailto:")) {
            return (
                <MailLink href={href} className={className}>
                    {children}
                </MailLink>
            );
        }

        return (
            <a className={className} href={href} target="_blank" rel="noopener noreferrer">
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