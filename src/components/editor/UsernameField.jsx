import PropTypes from "prop-types";
import { SITE_DOMAIN } from "@/data/siteData";
import "./UsernameField.css";

function UsernameField({ username, onChange }) {
    return (
        <section className="username-field">
            <label className="username-field__label" htmlFor="username">
                Username
            </label>

            <div className="username-field__row">
                <span className="username-field__prefix">{SITE_DOMAIN}/</span>
                <input
                    id="username"
                    type="text"
                    className="username-field__input"
                    placeholder="jc"
                    value={username}
                    onChange={(event) => onChange(event.target.value)}
                />
                <span className="username-field__dot"></span>
            </div>

            <p className="username-field__hint">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                </svg>
                Available · Live URL updates instantly
            </p>
        </section>
    );
}

UsernameField.propTypes = {
    username: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default UsernameField;