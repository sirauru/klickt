import PropTypes from "prop-types";
import { DEVICES, SITE_DOMAIN } from "@/data/siteData";
import "./PreviewToolbar.css";

function PreviewToolbar({ device, username, onDeviceChange }) {
    const deviceButtons = DEVICES.map((item) => (
        <button
            key={item}
            type="button"
            className={`device-button ${device === item ? "device-button--active" : ""}`}
            onClick={() => onDeviceChange(item)}
        >
            {item}
        </button>
    ));

    return (
        <div className="preview-toolbar">
            <div className="preview-toolbar__left">
                <div className="device-switch">{deviceButtons}</div>

                <p className="preview-toolbar__live">
                    <span className="preview-toolbar__live-dot"></span>
                    Live preview
                </p>
            </div>

            <div className="preview-toolbar__right">
                <div className="window-dots">
                    <span className="window-dots__dot window-dots__dot--red"></span>
                    <span className="window-dots__dot window-dots__dot--yellow"></span>
                    <span className="window-dots__dot window-dots__dot--green"></span>
                </div>

                <p className="preview-toolbar__url">
                    {SITE_DOMAIN}/{username || "jc"}
                </p>
            </div>
        </div>
    );
}

PreviewToolbar.propTypes = {
    device: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    onDeviceChange: PropTypes.func.isRequired,
};

export default PreviewToolbar;