import { useState } from "react";
import PropTypes from "prop-types";
import "./FormField.css";

function FormField({
    id,
    label,
    type = "text",
    value,
    error,
    placeholder,
    autoComplete,
    onChange,
    onBlur,
    children,
}) {
    const [isVisible, setIsVisible] = useState(false);
    const isPassword = type === "password";
    const inputType = isPassword && isVisible ? "text" : type;
    const errorId = `${id}-error`;

    const inputClass = [
        "field__input",
        error ? "field__input--error" : "",
        isPassword ? "field__input--toggle" : "",
    ].join(" ");

    return (
        <div className="field">
            <label className="field__label" htmlFor={id}>
                {label}
            </label>

            <div className="field__control">
                <input
                    id={id}
                    name={id}
                    type={inputType}
                    className={inputClass}
                    value={value}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : undefined}
                    onChange={onChange}
                    onBlur={onBlur}
                />

                {isPassword && (
                    <button
                        type="button"
                        className="field__toggle"
                        aria-label={isVisible ? "Hide password" : "Show password"}
                        aria-pressed={isVisible}
                        onClick={() => setIsVisible((current) => !current)}
                    >
                        {isVisible ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                                <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                                <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                                <line x1="2" x2="22" y1="2" y2="22" />
                            </svg>
                        ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                        )}
                    </button>
                )}
            </div>

            {error && (
                <p id={errorId} className="field__error">
                    {error}
                </p>
            )}

            {children}
        </div>
    );
}

FormField.propTypes = {
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    type: PropTypes.string,
    value: PropTypes.string.isRequired,
    error: PropTypes.string,
    placeholder: PropTypes.string,
    autoComplete: PropTypes.string,
    onChange: PropTypes.func.isRequired,
    onBlur: PropTypes.func.isRequired,
    children: PropTypes.node,
};

export default FormField;