import PropTypes from "prop-types";
import { THEMES } from "@/data/siteData";
import "./ThemePicker.css";

function ThemePicker({ activeKey, onChange }) {
    const options = Object.entries(THEMES).map(([key, theme]) => {
        const isActive = activeKey === key;
        const swatchStyle = {
            background: theme.swatch,
            borderColor: key === "minimal" ? "#E8E6E1" : theme.swatch,
        };

        return (
            <button
                key={key}
                type="button"
                className={`theme-option ${isActive ? "theme-option--active" : ""}`}
                onClick={() => onChange(key, theme.label)}
            >
                <span className="theme-option__top">
                    <span className="theme-option__swatch" style={swatchStyle}>
                        <span className={`theme-option__dot theme-option__dot--${key}`}></span>
                    </span>
                    {isActive && <span className="theme-option__pulse"></span>}
                </span>
                <span className="theme-option__label">{theme.label}</span>
                <span className="theme-option__note">{theme.note}</span>
            </button>
        );
    });

    return (
        <section>
            <h3 className="sidebar__label sidebar__label--spaced">Theme</h3>
            <div className="theme-picker">{options}</div>
        </section>
    );
}

ThemePicker.propTypes = {
    activeKey: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default ThemePicker;