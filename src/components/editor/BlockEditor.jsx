import PropTypes from "prop-types";
import { BLOCK_FIELDS } from "@/data/siteData";
import "./BlockEditor.css";

function BlockEditor({ block, onUpdate }) {
    const fields = BLOCK_FIELDS[block.type] || BLOCK_FIELDS.text;
    const isLongText = block.type === "text";
    const titleId = `block-${block.id}-title`;
    const contentId = `block-${block.id}-content`;
    const metaId = `block-${block.id}-meta`;

    return (
        <div className="block-editor">
            <div>
                <label className="block-editor__label" htmlFor={titleId}>
                    Title
                </label>
                <input
                    id={titleId}
                    type="text"
                    className="block-editor__input"
                    value={block.title}
                    onChange={(event) => onUpdate(block.id, "title", event.target.value)}
                />
            </div>

            <div>
                <label className="block-editor__label" htmlFor={contentId}>
                    {fields.content}
                </label>
                {isLongText ? (
                    <textarea
                        id={contentId}
                        rows={3}
                        className="block-editor__input block-editor__input--long"
                        value={block.content}
                        onChange={(event) => onUpdate(block.id, "content", event.target.value)}
                    />
                ) : (
                    <input
                        id={contentId}
                        type="text"
                        className="block-editor__input"
                        value={block.content}
                        onChange={(event) => onUpdate(block.id, "content", event.target.value)}
                    />
                )}
            </div>

            {fields.meta && (
                <div>
                    <label className="block-editor__label" htmlFor={metaId}>
                        {fields.meta}
                    </label>
                    <input
                        id={metaId}
                        type="text"
                        className="block-editor__input"
                        value={block.meta || ""}
                        onChange={(event) => onUpdate(block.id, "meta", event.target.value)}
                    />
                </div>
            )}
        </div>
    );
}

BlockEditor.propTypes = {
    block: PropTypes.shape({
        id: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        content: PropTypes.string.isRequired,
        meta: PropTypes.string,
    }).isRequired,
    onUpdate: PropTypes.func.isRequired,
};

export default BlockEditor;