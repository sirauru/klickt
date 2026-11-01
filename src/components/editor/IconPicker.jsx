import { useState } from "react";
import PropTypes from "prop-types";
import LinkIcon from "@/components/ui/LinkIcon";
import { ICON_GROUPS, ICON_LIST } from "@/data/brandIcons";
import "./IconPicker.css";

/*
 * DOCU: Panel with a searchable grid of icons
 * "Automatic" clears the choice, so the icon follows the link address.
 * @param {string} value - Chosen icon key, or "" for automatic
 * @param {string} autoLabel - Text of the automatic button, such as "Automatic (GitHub)"
 * @param {Function} onSelect - Called with the icon key, or "" for automatic
 *
 */
function IconPicker({ value, autoLabel, onSelect }) {
    const [query, setQuery] = useState("");
    const search = query.trim().toLowerCase();

    const groups = ICON_GROUPS.map((group) => ({
        ...group,
        icons: ICON_LIST.filter(
            (icon) => icon.group === group.id && (!search || icon.label.toLowerCase().includes(search))
        ),
    })).filter((group) => group.icons.length > 0);

    return (
        <div className="icon-picker">
            <input
                type="search"
                className="icon-picker__search"
                placeholder="Search icons"
                aria-label="Search icons"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
            />

            <button
                type="button"
                className={`icon-picker__auto ${value === "" ? "icon-picker__auto--active" : ""}`}
                aria-pressed={value === ""}
                onClick={() => onSelect("")}
            >
                {autoLabel}
            </button>

            <div className="icon-picker__scroll">
                {groups.length === 0 && <p className="icon-picker__empty">No icon with that name.</p>}

                {groups.map((group) => (
                    <div key={group.id}>
                        <p className="icon-picker__group">{group.label}</p>
                        <div className="icon-picker__grid">
                            {group.icons.map((icon) => (
                                <button
                                    key={icon.key}
                                    type="button"
                                    className={`icon-picker__icon ${value === icon.key ? "icon-picker__icon--active" : ""}`}
                                    title={icon.label}
                                    aria-label={icon.label}
                                    aria-pressed={value === icon.key}
                                    onClick={() => onSelect(icon.key)}
                                >
                                    <LinkIcon icon={icon} size={18} />
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

IconPicker.propTypes = {
    value: PropTypes.string.isRequired,
    autoLabel: PropTypes.string.isRequired,
    onSelect: PropTypes.func.isRequired,
};

export default IconPicker;