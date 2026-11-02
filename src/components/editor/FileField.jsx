import { useRef, useState } from "react";
import PropTypes from "prop-types";
import Icon from "@/components/ui/Icon";
import { createClient } from "@/lib/supabase/client";
import { removeFile, uploadPdf } from "@/lib/fileApi";
import { getFileUrl } from "@/lib/fileUrl";
import "./FileField.css";

function FileField({ label, hint, filePath, size, onChange }) {
    const inputRef = useRef(null);
    const [isUploading, setIsUploading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const fileUrl = getFileUrl(filePath);

    /*
     * DOCU: Upload the picked PDF, save its path and size on the block, and delete the old file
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
            const uploaded = await uploadPdf(supabase, file);
            const previousPath = filePath;

            onChange(uploaded.path, uploaded.size);

            if (previousPath) {
                removeFile(supabase, previousPath);
            }
        } catch (error) {
            setErrorMessage(error.message || "Upload failed. Try again.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleRemove = () => {
        const previousPath = filePath;

        setErrorMessage("");
        onChange("", "");
        removeFile(createClient(), previousPath);
    };

    return (
        <div>
            <span className="file-field__label">{label}</span>

            <div className="file-field">
                <div className="file-field__preview">
                    <Icon name="file-text" size={20} />
                </div>

                <div className="file-field__info">
                    <p className="file-field__status">{fileUrl ? "PDF uploaded" : "No file yet"}</p>
                    {fileUrl && size && <p className="file-field__size">{size}</p>}

                    <div className="file-field__actions">
                        <button
                            type="button"
                            className="file-field__button"
                            disabled={isUploading}
                            onClick={() => inputRef.current.click()}
                        >
                            <Icon name="upload" size={14} />
                            {isUploading ? "Uploading..." : fileUrl ? "Replace" : "Upload PDF"}
                        </button>

                        {fileUrl && (
                            <a
                                className="file-field__button"
                                href={fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Open
                            </a>
                        )}

                        {fileUrl && (
                            <button
                                type="button"
                                className="file-field__button file-field__button--remove"
                                disabled={isUploading}
                                onClick={handleRemove}
                            >
                                <Icon name="trash" size={14} />
                                Remove
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <input ref={inputRef} type="file" accept="application/pdf" hidden onChange={handleFileChange} />

            {errorMessage ? (
                <p className="file-field__error" role="alert">
                    {errorMessage}
                </p>
            ) : (
                hint && <p className="file-field__hint">{hint}</p>
            )}
        </div>
    );
}

FileField.propTypes = {
    label: PropTypes.string.isRequired,
    hint: PropTypes.string,
    filePath: PropTypes.string.isRequired,
    size: PropTypes.string,
    onChange: PropTypes.func.isRequired,
};

export default FileField;