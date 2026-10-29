"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Topbar from "./Topbar";
import MockBanner from "./MockBanner";
import Toast from "./Toast";
import Sidebar from "./Sidebar";
import PreviewPanel from "./PreviewPanel";
import { BLOCK_DEFAULTS, BLOCK_LIMITS, MAX_BLOCKS, PROFILE_LIMITS, SITE_DOMAIN } from "@/data/siteData";
import { createClient } from "@/lib/supabase/client";
import { createDefaultPage, loadPage, savePage } from "@/lib/pageApi";
import { copyText } from "@/lib/clipboard";
import { removeImage } from "@/lib/imageApi";
import { USERNAME_MAX_LENGTH, validateUsername } from "@/lib/validators";
import "./EditorPage.css";

const SAVE_DELAY_MS = 800;

/*
 * DOCU: Turn the page state into a string to detect unsaved changes
 * @param {Object} page - Page state
 * @returns {string} - Snapshot string
 *
 */
const buildSnapshot = ({ displayName, bio, status, location, avatarPath, username, themeKey, isPublished, blocks }) =>
    JSON.stringify({
        avatarPath,
        displayName,
        bio,
        status,
        location,
        username,
        themeKey,
        isPublished,
        blocks: blocks.map(({ id, type, title, content, meta, url, imagePath }) => ({
            imagePath,
            id,
            type,
            title,
            content,
            meta,
            url,
        })),
    });

function EditorPage() {
    const router = useRouter();

    const [loadStatus, setLoadStatus] = useState("loading");
    const [saveStatus, setSaveStatus] = useState("idle");
    const [userId, setUserId] = useState(null);

    const [device, setDevice] = useState("mobile");
    const [themeKey, setThemeKey] = useState("minimal");
    const [displayName, setDisplayName] = useState("");
    const [bio, setBio] = useState("");
    const [status, setStatus] = useState("");
    const [avatarPath, setAvatarPath] = useState("");
    const [location, setLocation] = useState("");
    const [username, setUsername] = useState("");
    const [usernameError, setUsernameError] = useState("");
    const [blocks, setBlocks] = useState([]);
    const [selectedBlockId, setSelectedBlockId] = useState(null);
    const [activeView, setActiveView] = useState("dashboard");
    const [isPublished, setIsPublished] = useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [toast, setToast] = useState(null);
    const [publishState, setPublishState] = useState("idle");

    const loadStartedRef = useRef(false);
    const lastSavedRef = useRef("");
    const savedUsernameRef = useRef("");
    const saveChainRef = useRef(Promise.resolve());

    useEffect(() => {
        if (loadStartedRef.current) {
            return;
        }

        loadStartedRef.current = true;

        const loadEditor = async () => {
            try {
                const supabase = createClient();
                const { data } = await supabase.auth.getUser();

                if (!data.user) {
                    router.push("/login");
                    return;
                }

                let page = await loadPage(supabase, data.user.id);

                if (!page) {
                    try {
                        page = await createDefaultPage(supabase, data.user);
                    } catch (createError) {
                        page = await loadPage(supabase, data.user.id);

                        if (!page) {
                            throw createError;
                        }
                    }
                }

                setUserId(data.user.id);
                setDisplayName(page.displayName);
                setBio(page.bio);
                setStatus(page.status);
                setAvatarPath(page.avatarPath);
                setLocation(page.location);
                setUsername(page.username);
                setThemeKey(page.themeKey);
                setIsPublished(page.isPublished);
                setBlocks(page.blocks);

                lastSavedRef.current = buildSnapshot(page);
                savedUsernameRef.current = page.username;
                setLoadStatus("ready");
            } catch (error) {
                setLoadStatus("error");
            }
        };

        loadEditor();
    }, [router]);

    useEffect(() => {
        if (loadStatus !== "ready") {
            return;
        }

        const page = { displayName, bio, status, location, avatarPath, username, themeKey, isPublished, blocks };
        const snapshot = buildSnapshot(page);

        if (snapshot === lastSavedRef.current) {
            return;
        }

        setSaveStatus("saving");

        const timer = setTimeout(() => {
            const isUsernameValid = !validateUsername(username);
            const pageToSave = {
                ...page,
                username: isUsernameValid ? username : savedUsernameRef.current,
            };

            saveChainRef.current = saveChainRef.current.then(async () => {
                try {
                    const result = await savePage(
                        createClient(),
                        userId,
                        pageToSave,
                        savedUsernameRef.current
                    );

                    lastSavedRef.current = snapshot;

                    if (result.usernameTaken) {
                        setUsernameError("That username is taken.");
                    } else if (isUsernameValid) {
                        savedUsernameRef.current = username;
                    }

                    setSaveStatus("saved");
                } catch (error) {
                    setSaveStatus("error");
                }
            });
        }, SAVE_DELAY_MS);

        return () => clearTimeout(timer);
    }, [displayName, bio, status, location, avatarPath, username, themeKey, isPublished, blocks, loadStatus, userId]);

    useEffect(() => {
        if (!toast) {
            return;
        }

        const timer = setTimeout(() => setToast(null), 2500);

        return () => clearTimeout(timer);
    }, [toast]);

    useEffect(() => {
        if (publishState !== "copied") {
            return;
        }

        const timer = setTimeout(() => setPublishState("idle"), 2000);

        return () => clearTimeout(timer);
    }, [publishState]);

    /*
     * DOCU: Copy the public link of a published page
     * Does nothing while changes are still saving, so the copied link is always the saved one.
     *
     */
    const handleCopyLink = async () => {
        if (!pageHref) {
            setToast("Saving changes. Try again in a moment.");
            return;
        }

        const copied = await copyText(`${window.location.origin}${pageHref}`);

        if (copied) {
            setPublishState("copied");
            setToast("Link copied to clipboard");
            return;
        }

        setToast(`Copy failed. Your link: ${SITE_DOMAIN}/${username}`);
    };

    const handleUnpublish = () => {
        setIsPublished(false);
        setToast("Unpublished. The page is private again.");
    };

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

    const handleNameChange = (value) => {
        setDisplayName(value.slice(0, PROFILE_LIMITS.name));
    };

    const handleStatusChange = (value) => {
        setStatus(value.slice(0, PROFILE_LIMITS.status));
    };

    const handleLocationChange = (value) => {
        setLocation(value.slice(0, PROFILE_LIMITS.location));
    };

    /*
     * DOCU: Add a new block to the end of the list and open its editor
     * @param {string} type - Block type key from BLOCK_DEFAULTS
     *
     */
    const handleAddBlock = (type) => {
        if (blocks.length >= MAX_BLOCKS) {
            setToast(`Block limit reached (${MAX_BLOCKS})`);
            return;
        }

        const defaults = BLOCK_DEFAULTS[type] || BLOCK_DEFAULTS.text;
        const id = crypto.randomUUID();

        setBlocks((current) => [...current, { id, type, ...defaults }]);
        setSelectedBlockId(id);
        setToast(`+ ${defaults.title} added`);
    };

    const handleRemoveBlock = (id) => {
        const removed = blocks.find((block) => block.id === id);

        if (removed && removed.imagePath) {
            removeImage(createClient(), removed.imagePath);
        }
        setBlocks((current) => current.filter((block) => block.id !== id));
        setToast("Block removed");
    };

    /*
     * DOCU: Move a block to the position of another block
     * @param {string} fromId - Id of the block being moved
     * @param {string} toId - Id of the block whose position it takes
     *
     */
    const handleMoveBlock = (fromId, toId) => {
        setBlocks((current) => {
            const from = current.findIndex((block) => block.id === fromId);
            const to = current.findIndex((block) => block.id === toId);

            if (from === -1 || to === -1 || from === to) {
                return current;
            }

            const next = [...current];
            const [moved] = next.splice(from, 1);

            next.splice(to, 0, moved);

            return next;
        });
    };

    const handleToggleSelectBlock = (id) => {
        setSelectedBlockId((current) => (current === id ? null : id));
    };

    /*
     * DOCU: Update one field of a block and cut the value to the database limit
     * @param {string} id - Block id
     * @param {string} field - Field name (title, content, meta, or url)
     * @param {string} value - New field value
     *
     */
    const handleUpdateBlock = (id, field, value) => {
        const limit = BLOCK_LIMITS[field];

        setBlocks((current) =>
            current.map((block) =>
                block.id === id ? { ...block, [field]: value.slice(0, limit) } : block
            )
        );
    };

    /*
     * DOCU: Keep only lowercase letters, numbers, and dashes in the username
     * @param {string} value - Raw input value
     *
     */
    const handleUsernameChange = (value) => {
        setUsernameError("");
        setUsername(value.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, USERNAME_MAX_LENGTH));
    };

    /*
     * DOCU: Publish the page. Saves everything first, then copies the public link.
     * The top bar shows "Publishing..." until the save is done.
     *
     */
    const handlePublish = async () => {
        if (publishState !== "idle") {
            return;
        }

        if (validateUsername(username) || usernameError) {
            setToast("Fix the username before publishing");
            return;
        }

        setPublishState("publishing");

        const page = { displayName, bio, status, location, avatarPath, username, themeKey, isPublished: true, blocks };

        try {
            await saveChainRef.current;

            const result = await savePage(createClient(), userId, page, savedUsernameRef.current);

            if (result.usernameTaken) {
                setUsernameError("That username is taken.");
                setToast("That username is taken. Pick another one to publish.");
                return;
            }

            lastSavedRef.current = buildSnapshot(page);
            savedUsernameRef.current = username;
            setIsPublished(true);
            setSaveStatus("saved");

            const copied = await copyText(`${window.location.origin}/${username}`);

            setToast(
                copied ? "Published · Link copied to clipboard" : `Published at ${SITE_DOMAIN}/${username}`
            );
        } catch (error) {
            setToast("Could not publish. Try again.");
        } finally {
            setPublishState("idle");
        }
    };

    const handleTogglePreview = () => {
        setToast(isPreviewOpen ? "Closed preview overlay" : "Opened full preview (mock)");
        setIsPreviewOpen((current) => !current);
    };

    const handleChangelog = () => {
        setToast("Changelog: +3 blocks edited (mock)");
    };

    const canOpenPage = isPublished && saveStatus !== "saving" && !usernameError && !validateUsername(username);
    const pageHref = canOpenPage ? `/${username}` : null;

    if (loadStatus === "loading") {
        return (
            <main className="editor__state">
                <p>Loading your page...</p>
            </main>
        );
    }

    if (loadStatus === "error") {
        return (
            <main className="editor__state">
                <p>Could not load your page.</p>
                <button type="button" className="editor__retry" onClick={() => window.location.reload()}>
                    Try again
                </button>
            </main>
        );
    }

    return (
        <div className="editor">
            <Topbar
                activeView={activeView}
                isPublished={isPublished}
                isPreviewOpen={isPreviewOpen}
                pageHref={pageHref}
                publishState={publishState}
                onCopyLink={handleCopyLink}
                onUnpublish={handleUnpublish}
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
                    status={status}
                    location={location}
                    onNameChange={handleNameChange}
                    avatarPath={avatarPath}
                    onAvatarChange={setAvatarPath}
                    onBioChange={setBio}
                    onStatusChange={handleStatusChange}
                    onLocationChange={handleLocationChange}
                    themeKey={themeKey}
                    onThemeChange={handleThemeChange}
                    blocks={blocks}
                    selectedBlockId={selectedBlockId}
                    onAddBlock={handleAddBlock}
                    onRemoveBlock={handleRemoveBlock}
                    onUpdateBlock={handleUpdateBlock}
                    onMoveBlock={handleMoveBlock}
                    onToggleSelectBlock={handleToggleSelectBlock}
                    username={username}
                    usernameError={validateUsername(username) || usernameError}
                    onUsernameChange={handleUsernameChange}
                    saveStatus={saveStatus}
                    isPublished={isPublished}
                    onChangelog={handleChangelog}
                />

                <PreviewPanel
                    device={device}
                    onDeviceChange={handleDeviceChange}
                    themeKey={themeKey}
                    displayName={displayName}
                    bio={bio}
                    status={status}
                    location={location}
                    username={username}
                    blocks={blocks}
                    avatarPath={avatarPath}
                    onNotify={setToast}
                />
            </div>

            <Toast message={toast} />
        </div>
    );
}

export default EditorPage;