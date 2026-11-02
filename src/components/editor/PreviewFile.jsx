import PropTypes from "prop-types";
import ActionTarget from "./ActionTarget";
import Icon from "@/components/ui/Icon";
import { getFileUrl } from "@/lib/fileUrl";
import "./PreviewFile.css";

/*
 * DOCU: Card that opens an uploaded PDF
 * A real link on the live page. Plain content in the editor preview.
 * @param {string} title - Card title, such as "Resume"
 * @param {string} description - Optional line under the title
 * @param {string} size - Size text saved on upload, such as "240 KB"
 * @param {string} filePath - Storage path of the PDF
 * @param {boolean} isLive - True on the public page
 *
 */
function PreviewFile({ title, description, size, filePath, isLive = false }) {
    const fileUrl = getFileUrl(filePath);

    return (
        <section>
            <ActionTarget className="file-card" href={isLive ? fileUrl : ""} isLive={isLive}>
                <span className="file-card__icon">
                    <Icon name="file-text" size={20} />
                </span>

                <span className="file-card__text">
                    <span className="file-card__title">{title || "File"}</span>
                    {description && <span className="file-card__note">{description}</span>}
                    <span className="file-card__meta">{size ? `PDF · ${size}` : "PDF"}</span>
                </span>

                <span className="file-card__arrow">
                    <Icon name="arrow-up-right" size={16} />
                </span>
            </ActionTarget>
        </section>
    );
}

PreviewFile.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    size: PropTypes.string,
    filePath: PropTypes.string,
    isLive: PropTypes.bool,
};

export default PreviewFile;