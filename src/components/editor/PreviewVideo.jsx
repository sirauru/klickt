import PropTypes from "prop-types";
import "./PreviewVideo.css";

function PreviewVideo({ title, details, onNotify }) {
    return (
        <section>
            <h2 className="video__label">Featured Video</h2>

            <button type="button" className="video-card" onClick={() => onNotify("Video played (mock)")}>
                <span className="video-card__bg">
                    <span className="video-card__bg-top"></span>
                    <span className="video-card__bg-bottom"></span>
                </span>

                <span className="video-card__play">▶</span>

                <span className="video-card__caption">
                    <span className="video-card__title">{title || "Untitled video"}</span>
                    <span className="video-card__meta">{details}</span>
                </span>
            </button>
        </section>
    );
}

PreviewVideo.propTypes = {
    title: PropTypes.string.isRequired,
    details: PropTypes.string.isRequired,
    onNotify: PropTypes.func.isRequired,
};

export default PreviewVideo;