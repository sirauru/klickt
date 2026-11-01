import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import BlockEditor from "./BlockEditor";
import Icon from "@/components/ui/Icon";
import { BLOCK_ICONS, QUICK_ADD } from "@/data/siteData";
import { getBlockSummary } from "@/lib/blockSummary";
import { getBlockTitle } from "@/lib/linkLabel";
import "./BlockManager.css";

/*
 * DOCU: Find the block row under a screen point
 * @param {number} x - Pointer x position
 * @param {number} y - Pointer y position
 * @returns {string|null} - Block id of the row, or null when the point is not over a row
 *
 */
const getRowIdAt = (x, y) => {
    const element = document.elementFromPoint(x, y);
    const row = element ? element.closest("[data-block-id]") : null;

    return row ? row.dataset.blockId : null;
};

function BlockManager({ blocks, selectedBlockId, onAdd, onRemove, onToggleSelect, onUpdate, onMove }) {
    const [draggedId, setDraggedId] = useState(null);
    const [overId, setOverId] = useState(null);
    const focusIdRef = useRef(null);

    useEffect(() => {
        if (!focusIdRef.current) {
            return;
        }

        const grip = document.querySelector(`[data-grip-id="${focusIdRef.current}"]`);

        if (grip) {
            grip.focus();
        }

        focusIdRef.current = null;
    }, [blocks]);

    /*
     * DOCU: Start dragging a block from its grip. Works with mouse, pen, and touch.
     * The block moves to the row it is released on.
     * @param {PointerEvent} event - Pointer down event on the grip
     * @param {string} id - Id of the dragged block
     *
     */
    const handleGripPointerDown = (event, id) => {
        if (event.pointerType === "mouse" && event.button !== 0) {
            return;
        }

        event.preventDefault();
        setDraggedId(id);
        setOverId(id);

        function handleMove(moveEvent) {
            setOverId(getRowIdAt(moveEvent.clientX, moveEvent.clientY));
        }

        function handleUp(upEvent) {
            finish(upEvent, true);
        }

        function handleCancel(cancelEvent) {
            finish(cancelEvent, false);
        }

        function finish(endEvent, shouldMove) {
            window.removeEventListener("pointermove", handleMove);
            window.removeEventListener("pointerup", handleUp);
            window.removeEventListener("pointercancel", handleCancel);

            const targetId = shouldMove ? getRowIdAt(endEvent.clientX, endEvent.clientY) : null;

            if (targetId && targetId !== id) {
                onMove(id, targetId);
            }

            setDraggedId(null);
            setOverId(null);
        }

        window.addEventListener("pointermove", handleMove);
        window.addEventListener("pointerup", handleUp);
        window.addEventListener("pointercancel", handleCancel);
    };

    /*
     * DOCU: Move a block one step with the arrow keys while its grip is focused
     * @param {KeyboardEvent} event - Key down event on the grip
     * @param {number} index - Current position of the block
     *
     */
    const handleGripKeyDown = (event, index) => {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") {
            return;
        }

        event.preventDefault();

        const target = blocks[event.key === "ArrowUp" ? index - 1 : index + 1];

        if (!target) {
            return;
        }

        focusIdRef.current = blocks[index].id;
        onMove(blocks[index].id, target.id);
    };

    const draggedIndex = blocks.findIndex((block) => block.id === draggedId);

    const quickAddButtons = QUICK_ADD.map((item) => (
        <li key={item.label}>
            <button
                type="button"
                className="quick-add__button"
                aria-label={`Add ${item.label} block`}
                onClick={() => onAdd(item.type)}
            >
                <span className="quick-add__icon">
                    <Icon name={item.icon} size={18} />
                </span>
                <span className="quick-add__label">{item.label}</span>
            </button>
        </li>
    ));

    const blockItems = blocks.map((block, index) => {
        const isSelected = selectedBlockId === block.id;
        const title = getBlockTitle(block);

        let rowClass = "block-item";

        if (isSelected) {
            rowClass += " block-item--selected";
        }

        if (draggedId === block.id) {
            rowClass += " block-item--dragging";
        } else if (draggedId && overId === block.id) {
            rowClass += draggedIndex < index ? " block-item--drop-after" : " block-item--drop-before";
        }

        return (
            <li key={block.id}>
                <div className={rowClass} data-block-id={block.id}>
                    <button
                        type="button"
                        className="block-item__grip"
                        data-grip-id={block.id}
                        aria-label={`Move ${title}. Drag, or press arrow up or down.`}
                        onPointerDown={(event) => handleGripPointerDown(event, block.id)}
                        onKeyDown={(event) => handleGripKeyDown(event, index)}
                    >
                        <Icon name="grip" size={14} />
                    </button>

                    <span className="block-item__icon">
                        <Icon name={BLOCK_ICONS[block.type] || "type"} size={15} />
                    </span>

                    <div className="block-item__body">
                        <p className="block-item__title">
                            {title}
                            {block.isSample && <span className="block-item__sample">Sample</span>}
                        </p>
                        <p className="block-item__content">{getBlockSummary(block)}</p>
                    </div>

                    <div className="block-item__actions">
                        <button
                            type="button"
                            className="block-item__button block-item__button--edit"
                            aria-label={`Edit ${title}`}
                            onClick={() => onToggleSelect(block.id)}
                        >
                            <Icon name="pencil" size={13} />
                        </button>
                        <button
                            type="button"
                            className="block-item__button block-item__button--delete"
                            aria-label={`Delete ${title}`}
                            onClick={() => onRemove(block.id)}
                        >
                            <Icon name="trash" size={13} />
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

            {blocks.some((block) => block.isSample) && (
                <p className="block-manager__note">
                    {blocks.filter((block) => block.isSample).length} sample{" "}
                    {blocks.filter((block) => block.isSample).length === 1 ? "block" : "blocks"}. They stay hidden on
                    your live page until you edit them.
                </p>
            )}
            {blocks.length === 0 ? (
                <p className="block-list__empty">No blocks yet. Tap a button above to add your first one.</p>
            ) : (
                <ul className={`block-list ${draggedId ? "block-list--dragging" : ""}`}>{blockItems}</ul>
            )}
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
    onMove: PropTypes.func.isRequired,
};

export default BlockManager;