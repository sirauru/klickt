import PreviewToolbar from "./PreviewToolbar";
import PreviewFrame from "./PreviewFrame";
import { THEMES } from "@/data/siteData";
import "./PreviewPanel.css";

function PreviewPanel({
    device,
    onDeviceChange,
    themeKey,
    displayName,
    bio,
    status,
    location,
    avatarPath,
    contact,
    username,
    blocks,
}) {
    const theme = THEMES[themeKey] || THEMES.minimal;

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
                        status={status}
                        location={location}
                        avatarPath={avatarPath}
                        contact={contact}
                        blocks={blocks}
                    />
                </div>
            </div>
        </main>
    );
}

export default PreviewPanel;