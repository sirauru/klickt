import PropTypes from "prop-types";
import "./PreviewImage.css";

function PreviewImage({ title, caption }) {
    return (
        <section>
            {title && <h2 className="image-block__label">{title}</h2>}

            <figure>
                <div className="image-block__frame">
                    <span className="image-block__icon">◫</span>
                </div>
                {caption && <figcaption className="image-block__caption">{caption}</figcaption>}
            </figure>
        </section>
    );
}

PreviewImage.propTypes = {
    title: PropTypes.string.isRequired,
    caption: PropTypes.string.isRequired,
};

export default PreviewImage;