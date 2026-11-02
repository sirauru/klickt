import { useId } from "react";
import PropTypes from "prop-types";
import Icon from "@/components/ui/Icon";

/*
 * DOCU: Draw a link icon. A brand icon is a filled 24x24 path. A line icon uses the Icon component.
 * A brand with a gradient gets its own gradient id per icon, so several icons on one page never clash.
 * @param {Object} icon - Icon entry from ICON_LIST
 * @param {number} size - Width and height in pixels
 *
 */
function LinkIcon({ icon, size = 18 }) {
    const gradientId = useId();

    if (!icon) {
        return null;
    }

    if (icon.kind === "brand") {
        const hasGradient = Boolean(icon.gradient);

        return (
            <svg
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill={hasGradient ? `url(#${gradientId})` : icon.color || "currentColor"}
                aria-hidden="true"
                focusable="false"
            >
                {hasGradient && (
                    <defs>
                        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="2" y1="22" x2="22" y2="2">
                            {icon.gradient.map(([offset, color]) => (
                                <stop key={offset} offset={offset} stopColor={color} />
                            ))}
                        </linearGradient>
                    </defs>
                )}
                <path d={icon.path} />
            </svg>
        );
    }

    return <Icon name={icon.name} size={size} />;
}

LinkIcon.propTypes = {
    icon: PropTypes.shape({
        kind: PropTypes.string.isRequired,
        path: PropTypes.string,
        name: PropTypes.string,
        color: PropTypes.string,
        gradient: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)),
    }),
    size: PropTypes.number,
};

export default LinkIcon;