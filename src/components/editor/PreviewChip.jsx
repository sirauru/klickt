import PropTypes from "prop-types";
import "./PreviewChip.css";

function PreviewChip({ device, themeLabel }) {
    const deviceText = device === "mobile" ? "Phone preview · 390px" : "Desktop preview · 760px";

    return (
        <p className="preview-chip">
            <span className="preview-chip__dot"></span>
            {deviceText} · {themeLabel}
        </p>
    );
}

PreviewChip.propTypes = {
    device: PropTypes.string.isRequired,
    themeLabel: PropTypes.string.isRequired,
};

export default PreviewChip;