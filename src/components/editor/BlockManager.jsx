import { useEffect, useLayoutEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import BlockEditor from "./BlockEditor";
import Icon from "@/components/ui/Icon";
import { BLOCK_ICONS, QUICK_ADD } from "@/data/siteData";
import { getBlockSummary } from "@/lib/blockSummary";
import { getBlockTitle } from "@/lib/linkLabel";
import "./BlockManager.css";

const SHIFT_MS = 220;

/*
 * DOCU: Find which row slot a pointer height falls in
 * Slots are measured once when the drag starts, so rows mid-animation never change the answer.
 * @param {number} y - Pointer y position
 * @param {Array<{top: number, bottom: number}>} slots - Row slots in the original order
 * @param {number} current - Slot index kept when the pointer is in a gap between rows
 * @returns {number} - Slot index
 *
 */
const getSlotIndex = (y, slots, current) => {
    if (y < slots[0].top) {
        return 0;
    }

    if (y > slots[slots.length - 1].bottom) {
        return slots.length - 1;
    }

    const found = slots.findIndex((slot) => y >= slot.top && y <= slot.bottom);

    return found === -1 ? current : found;
};

/*
 * DOCU: Copy a list with one item moved to a new position
 * @param {Array} list - Source list
 * @param {number} from - Current index
 * @param {number} to - Target index
 * @returns {Array} - New list
 *
 */
const moveItem = (list, from, to) => {
    const next = [...list];
    const [moved] = next.splice(from, 1);

    next.splice(to, 0, moved);

    return next;
};

function BlockManager({ blocks, selectedBlockId, onAdd, onRemove, onToggleSelect, onUpdate, onMove }) {
    const [drag, setDrag] = useState(null);
    const [targetIndex, setTargetIndex] = useState(0);
    const focusIdRef = useRef(null);
    const listRef = useRef(null);
    const ghostRef = useRef(null);
    const itemRefs = useRef(new Map());
    const lastTopsRef = useRef(new Map());

    const shownBlocks = drag ? moveItem(blocks, drag.index, targetIndex) : blocks;
    const orderKey = shownBlocks.map((block) => block.id).join(",");
    const draggedBlock = drag ? blocks.find((block) => block.id === drag.id) : null;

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
     * Slide rows from their old position to the new one whenever the order changes.
     * Positions are measured against the list top, so page scroll never counts as movement.
     */
    useLayoutEffect(() => {
        const listTop = listRef.current ? listRef.current.getBoundingClientRect().top : 0;
        const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const tops = new Map();

        itemRefs.current.forEach((element, id) => {
            const top = element.getBoundingClientRect().top - listTop;
            const previous = lastTopsRef.current.get(id);

            tops.set(id, top);

            if (previous === undefined || prefersLessMotion || Math.abs(previous - top) < 1) {
                return;
            }

            element.style.transition = "none";
            element.style.transform = `translateY(${previous - top}px)`;
            element.getBoundingClientRect();

            requestAnimationFrame(() => {
                element.style.transition = `transform ${SHIFT_MS}ms cubic-bezier(0.2, 0.8, 0.2, 1)`;
                element.style.transform = "";
            });
        });

        lastTopsRef.current = tops;
    }, [orderKey]);

    const setItemRef = (id) => (element) => {
        if (element) {
            itemRefs.current.set(id, element);
        } else {
            itemRefs.current.delete(id);
        }
    };

    /*
     * DOCU: Start dragging a block from its grip. Works with mouse, pen, and touch.
     * The block lifts into a floating card, a slot marks the landing spot, and the other rows
     * make room live. The move is saved on release.
     * @param {PointerEvent} event - Pointer down event on the grip
     * @param {string} id - Id of the dragged block
     * @param {number} index - Current position of the block
     *
     */
    const handleGripPointerDown = (event, id, index) => {
        if (event.pointerType === "mouse" && event.button !== 0) {
            return;
        }

        event.preventDefault();

        const rowRect = event.currentTarget.closest("[data-block-id]").getBoundingClientRect();
        const slots = blocks.map((block) => {
            const rect = itemRefs.current.get(block.id).getBoundingClientRect();

            return { top: rect.top, bottom: rect.bottom };
        });
        const startY = event.clientY;
        let current = index;

        setDrag({
            id,
            index,
            left: rowRect.left,
            top: rowRect.top,
            width: rowRect.width,
            height: rowRect.height,
        });
        setTargetIndex(index);

        function handleMove(moveEvent) {
            if (ghostRef.current) {
                ghostRef.current.style.transform = `translate3d(0, ${moveEvent.clientY - startY}px, 0)`;
            }

            const next = getSlotIndex(moveEvent.clientY, slots, current);

            if (next !== current) {
                current = next;
                setTargetIndex(next);
            }
        }

        function handleUp() {
            finish(true);
        }

        function handleCancel() {
            finish(false);
        }

        function finish(shouldMove) {
            window.removeEventListener("pointermove", handleMove);
            window.removeEventListener("pointerup", handleUp);
            window.removeEventListener("pointercancel", handleCancel);

            if (shouldMove && current !== index) {
                onMove(id, blocks[current].id);
            }

            setDrag(null);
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

    /*
     * DOCU: Icon, title, and summary shared by the list row and the floating card
     * @param {Object} block - Editor block
     * @returns {JSX.Element} - Row content
     *
     */
    const renderRowInfo = (block) => (
        <>
            <span className="block-item__icon">
                <Icon name={BLOCK_ICONS[block.type] || "type"} size={15} />
            </span>

            <div className="block-item__body">
                <p className="block-item__title">
                    <span className="block-item__title-text">{getBlockTitle(block)}</span>
                    {block.isSample && <span className="block-item__sample">Sample</span>}
                </p>
                <p className="block-item__content">{getBlockSummary(block)}</p>
            </div>
        </>
    );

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

    const blockItems = shownBlocks.map((block) => {
        if (drag && drag.id === block.id) {
            return (
                <li key={block.id} ref={setItemRef(block.id)}>
                    <div className="block-slot" style={{ height: drag.height }}>
                        <span className="block-slot__label">Drop here</span>
                    </div>
                </li>
            );
        }

        const index = blocks.findIndex((item) => item.id === block.id);
        const isSelected = selectedBlockId === block.id;
        const title = getBlockTitle(block);

        return (
            <li key={block.id} ref={setItemRef(block.id)}>
                <div
                    className={`block-item ${isSelected ? "block-item--selected" : ""}`}
                    data-block-id={block.id}
                >
                    <button
                        type="button"
                        className="block-item__grip"
                        data-grip-id={block.id}
                        aria-label={`Move ${title}. Drag, or press arrow up or down.`}
                        onPointerDown={(event) => handleGripPointerDown(event, block.id, index)}
                        onKeyDown={(event) => handleGripKeyDown(event, index)}
                    >
                        <Icon name="grip" size={14} />
                    </button>

                    {renderRowInfo(block)}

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
                <ul ref={listRef} className={`block-list ${drag ? "block-list--dragging" : ""}`}>
                    {blockItems}
                </ul>
            )}

            {drag && draggedBlock && (
                <div
                    ref={ghostRef}
                    className="block-ghost"
                    aria-hidden="true"
                    style={{ left: drag.left, top: drag.top, width: drag.width, height: drag.height }}
                >
                    <div className="block-ghost__card">
                        <span className="block-item__grip block-item__grip--held">
                            <Icon name="grip" size={14} />
                        </span>
                        {renderRowInfo(draggedBlock)}
                    </div>
                </div>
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