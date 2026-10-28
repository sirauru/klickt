import PropTypes from "prop-types";
import BlockEditor from "./BlockEditor";
import { BLOCK_ICONS, QUICK_ADD } from "@/data/siteData";
import "./BlockManager.css";

function BlockManager({ blocks, selectedBlockId, onAdd, onRemove, onToggleSelect, onUpdate }) {
    const quickAddButtons = QUICK_ADD.map((item) => (
        <li key={item.label}>
            <button type="button" className="quick-add__button" onClick={() => onAdd(item.type)}>
                <span className="quick-add__icon">{item.icon}</span>
                <span className="quick-add__label">+ {item.label}</span>
            </button>
        </li>
    ));

    const blockItems = blocks.map((block) => {
        const isSelected = selectedBlockId === block.id;

        return (
            <li key={block.id}>
                <div className={`block-item ${isSelected ? "block-item--selected" : ""}`}>
                    <span className="block-item__grip">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="9" cy="5" r="1" />
                            <circle cx="9" cy="12" r="1" />
                            <circle cx="9" cy="19" r="1" />
                            <circle cx="15" cy="5" r="1" />
                            <circle cx="15" cy="12" r="1" />
                            <circle cx="15" cy="19" r="1" />
                        </svg>
                    </span>

                    <span className="block-item__icon">{BLOCK_ICONS[block.type] || "T"}</span>

                    <div className="block-item__body">
                        <p className="block-item__title">{block.title || "Untitled"}</p>
                        <p className="block-item__content">{block.content}</p>
                    </div>

                    <div className="block-item__actions">
                        <button
                            type="button"
                            className="block-item__button block-item__button--edit"
                            aria-label={`Edit ${block.title}`}
                            onClick={() => onToggleSelect(block.id)}
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                <path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4Z" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            className="block-item__button block-item__button--delete"
                            aria-label={`Delete ${block.title}`}
                            onClick={() => onRemove(block.id)}
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <polyline points="3 6 5 6 21 6" />
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                        </button>
                    </div>
                </div>

                {isSelected && <BlockEditor block={block} onUpdate={onUpdate} />}
            </li>
        );
    });

    return (
        <section>
            <div className="sidebar__heading">
                <h3 className="sidebar__label">Blocks</h3>
                <span className="block-manager__count">{blocks.length} added</span>
            </div>

            <ul className="quick-add">{quickAddButtons}</ul>
            <ul className="block-list">{blockItems}</ul>
        </section>
    );
}

BlockManager.propTypes = {
    blocks: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            type: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired,
            content: PropTypes.string.isRequired,
        })
    ).isRequired,
    selectedBlockId: PropTypes.string,
    onAdd: PropTypes.func.isRequired,
    onRemove: PropTypes.func.isRequired,
    onToggleSelect: PropTypes.func.isRequired,
    onUpdate: PropTypes.func.isRequired,
};

export default BlockManager;