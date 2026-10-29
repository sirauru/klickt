import { useRef, useState } from "react";
import PropTypes from "prop-types";
import Icon from "@/components/ui/Icon";
import { createClient } from "@/lib/supabase/client";
import { getInitials } from "@/lib/getInitials";
import { getImageUrl } from "@/lib/imageUrl";
import { AVATAR_OPTIONS, removeImage, uploadImage } from "@/lib/imageApi";
import "./AvatarPicker.css";

function AvatarPicker({ displayName, avatarPath, onChange, onError }) {
    const inputRef = useRef(null);
    const [isUploading, setIsUploading] = useState(false);
    const imageUrl = getImageUrl(avatarPath);

    /*
     * DOCU: Upload the picked photo, save its path on the profile, and delete the old file
     * @param {Event} event - File input change event
     *
     */
    const handleFileChange = async (event) => {
        const file = event.target.files[0];

        event.target.value = "";

        if (!file) {
            return;
        }

        onError("");
        setIsUploading(true);

        try {
            const supabase = createClient();
            const path = await uploadImage(supabase, file, AVATAR_OPTIONS);
            const previousPath = avatarPath;

            onChange(path);

            if (previousPath) {
                removeImage(supabase, previousPath);
            }
        } catch (error) {
            onError(error.message || "Upload failed. Try again.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleRemove = () => {
        const previousPath = avatarPath;

        onError("");
        onChange("");
        removeImage(createClient(), previousPath);
    };

    return (
        <div className="avatar-picker">
            <div className="avatar-picker__wrap">
                <button
                    type="button"
                    className={`avatar-picker__button ${isUploading ? "avatar-picker__button--busy" : ""}`}
                    aria-label="Change profile photo"
                    disabled={isUploading}
                    onClick={() => inputRef.current.click()}
                >
                    {imageUrl ? (
                        <img className="avatar-picker__image" src={imageUrl} alt="" />
                    ) : (
                        getInitials(displayName)
                    )}
                </button>

                <span className="avatar-picker__badge">
                    <Icon name="camera" size={10} strokeWidth={2} />
                </span>
            </div>

            {imageUrl && (
                <button type="button" className="avatar-picker__remove" disabled={isUploading} onClick={handleRemove}>
                    Remove
                </button>
            )}

            <input
                ref={inputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                hidden
                onChange={handleFileChange}
            />
        </div>
    );
}

AvatarPicker.propTypes = {
    displayName: PropTypes.string.isRequired,
    avatarPath: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    onError: PropTypes.func.isRequired,
};

export default AvatarPicker;