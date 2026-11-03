import { useEffect, useRef, useState } from "react";
import PreviewToolbar from "./PreviewToolbar";
import PreviewFrame from "./PreviewFrame";
import { THEMES } from "@/data/siteData";
import "./PreviewPanel.css";

const DESKTOP_WIDTH = 760;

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
    const stageRef = useRef(null);
    const [zoom, setZoom] = useState(1);

    /*
     * Shrink the desktop preview to the space available, so a small screen
     * shows the full desktop layout in miniature instead of a reflowed one.
     */
    useEffect(() => {
        const stage = stageRef.current;

        if (!stage) {
            return;
        }

        const updateZoom = () => {
            setZoom(Math.min(1, stage.clientWidth / DESKTOP_WIDTH));
        };

        updateZoom();

        const observer = new ResizeObserver(updateZoom);

        observer.observe(stage);

        return () => observer.disconnect();
    }, []);

    return (
        <main className="preview-panel">
            <PreviewToolbar device={device} username={username} onDeviceChange={onDeviceChange} />

            <div className="preview-panel__canvas">
                <div className="preview-panel__stage" ref={stageRef}>
                    <div
                        className={`preview-panel__zoom ${device === "mobile" ? "preview-panel__zoom--mobile" : ""}`}
                        style={{ zoom: device === "desktop" ? zoom : 1 }}
                    >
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
            </div>
        </main>
    );
}

export default PreviewPanel;