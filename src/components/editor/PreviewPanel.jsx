import PropTypes from "prop-types";
import PreviewToolbar from "./PreviewToolbar";
import PreviewFrame from "./PreviewFrame";
import PreviewChip from "./PreviewChip";
import { THEMES } from "@/data/siteData";
import "./PreviewPanel.css";

function PreviewPanel({ device, onDeviceChange, themeKey, displayName, bio, username, blocks, onNotify }) {
    const theme = THEMES[themeKey];

    return (
        <main className="preview-panel">
            <PreviewToolbar device={device} username={username} onDeviceChange={onDeviceChange} />

            <div className="preview-panel__canvas">
                <div className="preview-panel__stage">
                    <PreviewFrame
                        device={device}
                        themeKey={themeKey}
                        theme={theme}
                        displayName={displayName}
                        bio={bio}
                        username={username}
                        blocks={blocks}
                        onNotify={onNotify}
                    />
                </div>
            </div>

            <PreviewChip device={device} themeLabel={theme.label} />
        </main>
    );
}

PreviewPanel.propTypes = {
    device: PropTypes.string.isRequired,
    onDeviceChange: PropTypes.func.isRequired,
    themeKey: PropTypes.string.isRequired,
    displayName: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    blocks: PropTypes.array.isRequired,
    onNotify: PropTypes.func.isRequired,
};

export default PreviewPanel;