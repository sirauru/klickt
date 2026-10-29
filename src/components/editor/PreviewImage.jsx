import PropTypes from "prop-types";
import Icon from "@/components/ui/Icon";
import { getImageUrl } from "@/lib/imageUrl";
import "./PreviewImage.css";

function PreviewImage({ title, caption, imagePath }) {
    const imageUrl = getImageUrl(imagePath);

    return (
        <section>
            {title && <h2 className="image-block__label">{title}</h2>}

            <figure>
                <div className={`image-block__frame ${imageUrl ? "image-block__frame--filled" : ""}`}>
                    {imageUrl ? (
                        <img
                            className="image-block__image"
                            src={imageUrl}
                            alt={caption || title || ""}
                            loading="lazy"
                        />
                    ) : (
                        <Icon name="image" size={32} className="image-block__icon" />
                    )}
                </div>
                {caption && <figcaption className="image-block__caption">{caption}</figcaption>}
            </figure>
        </section>
    );
}

PreviewImage.propTypes = {
    title: PropTypes.string.isRequired,
    caption: PropTypes.string.isRequired,
    imagePath: PropTypes.string,
};

export default PreviewImage;