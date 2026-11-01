import PropTypes from "prop-types";
import Icon from "@/components/ui/Icon";

/*
 * DOCU: Draw a link icon. A brand icon is a filled 24x24 path. A line icon uses the Icon component.
 * @param {Object} icon - Icon entry from ICON_LIST
 * @param {number} size - Width and height in pixels
 *
 */
function LinkIcon({ icon, size = 18 }) {
    if (!icon) {
        return null;
    }

    if (icon.kind === "brand") {
        return (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                <path d={icon.path} />
            </svg>
        );
    }

    return <Icon name={icon.name} size={size} />;
}

LinkIcon.propTypes = {
    icon: PropTypes.shape({ kind: PropTypes.string.isRequired, path: PropTypes.string, name: PropTypes.string }),
    size: PropTypes.number,
};

export default LinkIcon;