import PropTypes from "prop-types";
import ProfileCard from "./ProfileCard";
import ThemePicker from "./ThemePicker";
import BlockManager from "./BlockManager";
import UsernameField from "./UsernameField";
import "./Sidebar.css";

function Sidebar({
    displayName,
    bio,
    onNameChange,
    onBioChange,
    themeKey,
    onThemeChange,
    blocks,
    selectedBlockId,
    onAddBlock,
    onRemoveBlock,
    onUpdateBlock,
    onToggleSelectBlock,
    username,
    onUsernameChange,
    onChangelog,
}) {
    return (
        <aside className="sidebar">
            <div className="sidebar__scroll">
                <ProfileCard
                    displayName={displayName}
                    bio={bio}
                    onNameChange={onNameChange}
                    onBioChange={onBioChange}
                />
                <ThemePicker activeKey={themeKey} onChange={onThemeChange} />
                <BlockManager
                    blocks={blocks}
                    selectedBlockId={selectedBlockId}
                    onAdd={onAddBlock}
                    onRemove={onRemoveBlock}
                    onUpdate={onUpdateBlock}
                    onToggleSelect={onToggleSelectBlock}
                />
                <UsernameField username={username} onChange={onUsernameChange} />
            </div>

            <footer className="sidebar__footer">
                <p className="sidebar__footer-text">Draft · {blocks.length} blocks</p>
                <button type="button" className="sidebar__changelog" onClick={onChangelog}>
                    View changelog
                </button>
            </footer>
        </aside>
    );
}

Sidebar.propTypes = {
    displayName: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    onNameChange: PropTypes.func.isRequired,
    onBioChange: PropTypes.func.isRequired,
    themeKey: PropTypes.string.isRequired,
    onThemeChange: PropTypes.func.isRequired,
    blocks: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            type: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired,
            content: PropTypes.string.isRequired,
        })
    ).isRequired,
    selectedBlockId: PropTypes.string,
    onAddBlock: PropTypes.func.isRequired,
    onRemoveBlock: PropTypes.func.isRequired,
    onUpdateBlock: PropTypes.func.isRequired,
    onToggleSelectBlock: PropTypes.func.isRequired,
    username: PropTypes.string.isRequired,
    onUsernameChange: PropTypes.func.isRequired,
    onChangelog: PropTypes.func.isRequired,
};

export default Sidebar;