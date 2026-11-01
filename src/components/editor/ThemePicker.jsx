import PropTypes from "prop-types";
import { THEMES } from "@/data/siteData";
import "./ThemePicker.css";

function ThemePicker({ activeKey, onChange }) {
    const options = Object.entries(THEMES).map(([key, theme]) => {
        const isActive = activeKey === key;

        return (
            <li key={key}>
                <button
                    type="button"
                    className={`theme-option ${isActive ? "theme-option--active" : ""}`}
                    aria-pressed={isActive}
                    title={theme.note}
                    onClick={() => onChange(key, theme.label)}
                >
                    <span className="theme-option__swatch" style={{ background: theme.bg }}>
                        <span className="theme-option__dot" style={{ background: theme.accent }}></span>
                    </span>
                    <span className="theme-option__label">{theme.label}</span>
                </button>
            </li>
        );
    });

    return (
        <section>
            <h3 className="sidebar__label sidebar__label--spaced">Theme</h3>
            <ul className="theme-picker">{options}</ul>
        </section>
    );
}

ThemePicker.propTypes = {
    activeKey: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default ThemePicker;