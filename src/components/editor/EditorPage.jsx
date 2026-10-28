"use client";

import { useEffect, useState } from "react";
import Topbar from "./Topbar";
import MockBanner from "./MockBanner";
import Toast from "./Toast";
import Sidebar from "./Sidebar";
import PreviewPanel from "./PreviewPanel";
import { BLOCK_DEFAULTS, INITIAL_BLOCKS, SITE_DOMAIN } from "@/data/siteData";
import "./EditorPage.css";

function EditorPage() {
    const [device, setDevice] = useState("mobile");
    const [themeKey, setThemeKey] = useState("minimal");
    const [displayName, setDisplayName] = useState("JC S.");
    const [bio, setBio] = useState("Software engineer based in the Philippines. Building reliable, user-friendly products for the web.");
    const [username, setUsername] = useState("jc");
    const [blocks, setBlocks] = useState(INITIAL_BLOCKS);
    const [selectedBlockId, setSelectedBlockId] = useState(null);
    const [activeView, setActiveView] = useState("dashboard");
    const [isPublished, setIsPublished] = useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        if (!toast) {
            return;
        }

        const timer = setTimeout(() => setToast(null), 2500);

        return () => clearTimeout(timer);
    }, [toast]);

    const handleNavChange = (view) => {
        const label = view.charAt(0).toUpperCase() + view.slice(1);

        setActiveView(view);
        setToast(`${label} — mock view`);
    };

    const handleBackToEditor = () => {
        setActiveView("dashboard");
    };

    const handleDeviceChange = (nextDevice) => {
        setDevice(nextDevice);
        setToast(`${nextDevice} preview`);
    };

    const handleThemeChange = (nextThemeKey, label) => {
        setThemeKey(nextThemeKey);
        setToast(`Theme: ${label}`);
    };

    /*
     * DOCU: Add a new block to the end of the list and open its editor
     * @param {string} type - Block type key from BLOCK_DEFAULTS
     *
     */
    const handleAddBlock = (type) => {
        const defaults = BLOCK_DEFAULTS[type] || BLOCK_DEFAULTS.text;
        const id = Date.now().toString();

        setBlocks((current) => [...current, { id, type, ...defaults }]);
        setSelectedBlockId(id);
        setToast(`+ ${defaults.title} added`);
    };

    const handleRemoveBlock = (id) => {
        setBlocks((current) => current.filter((block) => block.id !== id));
        setToast("Block removed");
    };

    const handleToggleSelectBlock = (id) => {
        setSelectedBlockId((current) => (current === id ? null : id));
    };

    /*
     * DOCU: Keep only lowercase letters, numbers, and dashes in the username
     * @param {string} value - Raw input value
     *
     */
    const handleUsernameChange = (value) => {
        setUsername(value.toLowerCase().replace(/[^a-z0-9-]/g, ""));
    };

    const handlePublish = () => {
        setIsPublished(true);
        setToast(`Published to ${SITE_DOMAIN}/${username}`);
    };

    const handleTogglePreview = () => {
        setToast(isPreviewOpen ? "Closed preview overlay" : "Opened full preview (mock)");
        setIsPreviewOpen((current) => !current);
    };

    /*
     * DOCU: Update one field of a block
     * @param {string} id - Block id
     * @param {string} field - Field name (title, content, or meta)
     * @param {string} value - New field value
     *
     */
    const handleUpdateBlock = (id, field, value) => {
        setBlocks((current) =>
            current.map((block) => (block.id === id ? { ...block, [field]: value } : block))
        );
    };

    const handleChangelog = () => {
        setToast("Changelog: +3 blocks edited (mock)");
    };

    return (
        <div className="editor">
            <Topbar
                activeView={activeView}
                isPublished={isPublished}
                isPreviewOpen={isPreviewOpen}
                onNavChange={handleNavChange}
                onTogglePreview={handleTogglePreview}
                onPublish={handlePublish}
            />

            {activeView !== "dashboard" && (
                <MockBanner view={activeView} onBack={handleBackToEditor} />
            )}

            <div className="editor__body">
                <Sidebar
                    displayName={displayName}
                    bio={bio}
                    onNameChange={setDisplayName}
                    onBioChange={setBio}
                    themeKey={themeKey}
                    onThemeChange={handleThemeChange}
                    blocks={blocks}
                    selectedBlockId={selectedBlockId}
                    onAddBlock={handleAddBlock}
                    onRemoveBlock={handleRemoveBlock}
                    onUpdateBlock={handleUpdateBlock}
                    onToggleSelectBlock={handleToggleSelectBlock}
                    username={username}
                    onUsernameChange={handleUsernameChange}
                    onChangelog={handleChangelog}
                />
                <PreviewPanel
                    device={device}
                    onDeviceChange={handleDeviceChange}
                    themeKey={themeKey}
                    displayName={displayName}
                    bio={bio}
                    username={username}
                    blocks={blocks}
                    onNotify={setToast}
                />
            </div>

            <Toast message={toast} />
        </div>
    );
}

export default EditorPage;