import ProfileCard from "./ProfileCard";
import TemplatePicker from "./TemplatePicker";
import ThemePicker from "./ThemePicker";
import BlockManager from "./BlockManager";
import UsernameField from "./UsernameField";
import "./Sidebar.css";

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
    return (
        <aside className="sidebar">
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
                <TemplatePicker onSelect={onSelectTemplate} />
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
        </aside>
    );
}

export default Sidebar;