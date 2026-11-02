import PropTypes from "prop-types";
import Icon from "@/components/ui/Icon";
import { BLOCK_ICONS, BLOCK_LABELS } from "@/data/siteData";
import "./PreviewGhost.css";

const HINTS = {
    link: "Paste a link to show it here",
    links: "Add your links to show them here",
    project: "Add a project to show it here",
    text: "Write something to show it here",
    youtube: "Paste a YouTube link to show the video",
    image: "Upload an image to show it here",
    list: "Add rows to show them here",
    tags: "Add items to show them here",
    file: "Upload a PDF to show it here",
};

/*
 * DOCU: Skeleton card for a block that has nothing to show yet
 * Only the editor preview draws it. The live page never shows an empty block.
 * @param {Object} block - Editor block
 *
 */
function PreviewGhost({ block }) {
    return (
        <div className="ghost">
            <span className="ghost__icon">
                <Icon name={BLOCK_ICONS[block.type] || "type"} size={18} />
            </span>
            <span className="ghost__text">
                <span className="ghost__title">{block.title || BLOCK_LABELS[block.type] || "Block"}</span>
                <span className="ghost__hint">{HINTS[block.type] || "Fill in this block to show it"}</span>
            </span>
        </div>
    );
}

PreviewGhost.propTypes = {
    block: PropTypes.shape({
        type: PropTypes.string.isRequired,
        title: PropTypes.string,
    }).isRequired,
};

export default PreviewGhost;