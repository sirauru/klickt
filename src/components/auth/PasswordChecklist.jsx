import PropTypes from "prop-types";
import "./PasswordChecklist.css";

function PasswordChecklist({ checks }) {
    const rules = [
        { key: "length", label: "At least 8 characters", isMet: checks.length },
        { key: "letterAndNumber", label: "At least one letter and one number", isMet: checks.letterAndNumber },
    ];

    const items = rules.map((rule) => (
        <li
            key={rule.key}
            className={`checklist__item ${rule.isMet ? "checklist__item--met" : ""}`}
        >
            <span className="checklist__icon">
                {rule.isMet && (
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                )}
            </span>
            {rule.label}
        </li>
    ));

    return <ul className="checklist">{items}</ul>;
}

PasswordChecklist.propTypes = {
    checks: PropTypes.shape({
        length: PropTypes.bool.isRequired,
        letterAndNumber: PropTypes.bool.isRequired,
    }).isRequired,
};

export default PasswordChecklist;