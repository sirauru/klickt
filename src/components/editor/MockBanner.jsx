import PropTypes from "prop-types";
import "./MockBanner.css";

function MockBanner({ view, onBack }) {
    return (
        <div className="mock-banner">
            <span>
                Viewing <strong className="mock-banner__view">{view}</strong> — this is a visual mock. Data is static.
            </span>
            <button type="button" className="mock-banner__back" onClick={onBack}>
                Back to editor
            </button>
        </div>
    );
}

MockBanner.propTypes = {
    view: PropTypes.string.isRequired,
    onBack: PropTypes.func.isRequired,
};

export default MockBanner;