import { useRef, useState } from "react";
import PropTypes from "prop-types";
import Icon from "@/components/ui/Icon";
import { createClient } from "@/lib/supabase/client";
import { getImageUrl } from "@/lib/imageUrl";
import { removeImage, uploadImage } from "@/lib/imageApi";
import "./ImageField.css";

function ImageField({ label, hint, imagePath, onChange }) {
    const inputRef = useRef(null);
    const [isUploading, setIsUploading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const imageUrl = getImageUrl(imagePath);

    /*
     * DOCU: Upload the picked file, save its path on the block, and delete the old file
     * @param {Event} event - File input change event
     *
     */
    const handleFileChange = async (event) => {
        const file = event.target.files[0];

        event.target.value = "";

        if (!file) {
            return;
        }

        setErrorMessage("");
        setIsUploading(true);

        try {
            const supabase = createClient();
            const path = await uploadImage(supabase, file);
            const previousPath = imagePath;

            onChange(path);

            if (previousPath) {
                removeImage(supabase, previousPath);
            }
        } catch (error) {
            setErrorMessage(error.message || "Upload failed. Try again.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleRemove = () => {
        const previousPath = imagePath;

        onChange("");
        removeImage(createClient(), previousPath);
    };

    return (
        <div>
            <span className="image-field__label">{label}</span>

            <div className="image-field">
                <div className="image-field__preview">
                    {imageUrl ? (
                        <img className="image-field__image" src={imageUrl} alt="" />
                    ) : (
                        <Icon name="image" size={20} />
                    )}
                </div>

                <div className="image-field__actions">
                    <button
                        type="button"
                        className="image-field__button"
                        disabled={isUploading}
                        onClick={() => inputRef.current.click()}
                    >
                        <Icon name="upload" size={14} />
                        {isUploading ? "Uploading..." : imageUrl ? "Replace" : "Upload"}
                    </button>

                    {imageUrl && (
                        <button
                            type="button"
                            className="image-field__button image-field__button--remove"
                            disabled={isUploading}
                            onClick={handleRemove}
                        >
                            <Icon name="trash" size={14} />
                            Remove
                        </button>
                    )}
                </div>
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                hidden
                onChange={handleFileChange}
            />

            {errorMessage ? (
                <p className="image-field__error" role="alert">
                    {errorMessage}
                </p>
            ) : (
                hint && <p className="image-field__hint">{hint}</p>
            )}
        </div>
    );
}

ImageField.propTypes = {
    label: PropTypes.string.isRequired,
    hint: PropTypes.string,
    imagePath: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default ImageField;