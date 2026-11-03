import { useState } from "react";
import ProfileCard from "./ProfileCard";
import TemplatePicker from "./TemplatePicker";
import ThemePicker from "./ThemePicker";
import BlockManager from "./BlockManager";
import UsernameField from "./UsernameField";
import "./Sidebar.css";

const MIN_WIDTH = 320;
const MAX_WIDTH = 640;
const DEFAULT_WIDTH = 360;
const KEY_STEP = 20;

/*
 * DOCU: Keep the sidebar width between the minimum and the maximum
 * @param {number} value - Wanted width in pixels
 * @returns {number} - Width inside the allowed range
 *
 */
const clampWidth = (value) => Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, value));

const STATUS_TEXT = {
    saving: "Saving...",
    saved: "Saved",
    error: "Save failed",
};

/*
 * DOCU: Pick the status label for the sidebar footer
 * @param {string} saveStatus - idle, saving, saved, or error
 * @param {boolean} isPublished - Publish state
 * @returns {string} - Label text
 *
 */
const getStatusText = (saveStatus, isPublished) =>
    STATUS_TEXT[saveStatus] || (isPublished ? "Published" : "Draft");

function Sidebar({
    displayName,
    bio,
    status,
    location,
    contact,
    avatarPath,
    onNameChange,
    onAvatarChange,
    onBioChange,
    onStatusChange,
    onLocationChange,
    onContactChange,
    themeKey,
    onThemeChange,
    onSelectTemplate,
    activeTemplateId,
    blocks,
    selectedBlockId,
    onAddBlock,
    onRemoveBlock,
    onUpdateBlock,
    onMoveBlock,
    onToggleSelectBlock,
    username,
    usernameError,
    onUsernameChange,
    saveStatus,
    isPublished,
}) {
    const [width, setWidth] = useState(DEFAULT_WIDTH);
    const [isResizing, setIsResizing] = useState(false);

    /*
     * DOCU: Start resizing the sidebar from the handle. Works with mouse, pen, and touch.
     * The width follows the pointer until it is released.
     * @param {PointerEvent} event - Pointer down event on the handle
     *
     */
    const handleResizeStart = (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) {
            return;
        }

        event.preventDefault();

        const startX = event.clientX;
        const startWidth = width;

        setIsResizing(true);

        function handleMove(moveEvent) {
            setWidth(clampWidth(startWidth + moveEvent.clientX - startX));
        }

        function handleEnd() {
            window.removeEventListener("pointermove", handleMove);
            window.removeEventListener("pointerup", handleEnd);
            window.removeEventListener("pointercancel", handleEnd);
            setIsResizing(false);
        }

        window.addEventListener("pointermove", handleMove);
        window.addEventListener("pointerup", handleEnd);
        window.addEventListener("pointercancel", handleEnd);
    };

    /*
     * DOCU: Resize with the arrow keys while the handle is focused
     * @param {KeyboardEvent} event - Key down event on the handle
     *
     */
    const handleResizeKeyDown = (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
            return;
        }

        event.preventDefault();
        setWidth((current) => clampWidth(current + (event.key === "ArrowRight" ? KEY_STEP : -KEY_STEP)));
    };

    return (
        <aside
            className={`sidebar ${isResizing ? "sidebar--resizing" : ""}`}
            style={{ "--sidebar-width": `${width}px` }}
        >
            <div className="sidebar__scroll">
                <ProfileCard
                    displayName={displayName}
                    bio={bio}
                    status={status}
                    location={location}
                    contact={contact}
                    avatarPath={avatarPath}
                    onNameChange={onNameChange}
                    onAvatarChange={onAvatarChange}
                    onBioChange={onBioChange}
                    onStatusChange={onStatusChange}
                    onLocationChange={onLocationChange}
                    onContactChange={onContactChange}
                />
                <TemplatePicker onSelect={onSelectTemplate} activeId={activeTemplateId} />
                <ThemePicker activeKey={themeKey} onChange={onThemeChange} />
                <BlockManager
                    blocks={blocks}
                    selectedBlockId={selectedBlockId}
                    onAdd={onAddBlock}
                    onRemove={onRemoveBlock}
                    onUpdate={onUpdateBlock}
                    onMove={onMoveBlock}
                    onToggleSelect={onToggleSelectBlock}
                />
                <UsernameField username={username} error={usernameError} onChange={onUsernameChange} />
            </div>

            <footer className="sidebar__footer">
                <p className="sidebar__footer-text">
                    {getStatusText(saveStatus, isPublished)} · {blocks.length} blocks
                </p>
            </footer>

            <div
                className="sidebar__resizer"
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize sidebar"
                aria-valuenow={width}
                aria-valuemin={MIN_WIDTH}
                aria-valuemax={MAX_WIDTH}
                tabIndex={0}
                onPointerDown={handleResizeStart}
                onKeyDown={handleResizeKeyDown}
            >
                <span className="sidebar__grip" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="8 7 3 12 8 17" />
                        <polyline points="16 7 21 12 16 17" />
                    </svg>
                </span>
            </div>
        </aside>
    );
}

export default Sidebar;