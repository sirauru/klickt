import PropTypes from "prop-types";
import "./PreviewHero.css";

function PreviewHero({ displayName, bio }) {
    return (
        <header className="preview-hero">
            <div className="preview-hero__inner">
                <div className="preview-hero__avatar-wrap">
                    <div className="preview-hero__avatar">JC</div>
                    <span className="preview-hero__badge">✓</span>
                </div>

                <div>
                    <h1 className="preview-hero__name serif">{displayName || "JC S."}</h1>
                    <p className="preview-hero__bio">{bio}</p>
                </div>

                <div className="preview-hero__pills">
                    <span className="preview-hero__pill preview-hero__pill--status">Open to work</span>
                    <span className="preview-hero__pill preview-hero__pill--place">Philippines · GMT+8</span>
                </div>
            </div>
        </header>
    );
}

PreviewHero.propTypes = {
    displayName: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
};

export default PreviewHero;