"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Topbar from "./Topbar";
import Toast from "./Toast";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Sidebar from "./Sidebar";
import PreviewPanel from "./PreviewPanel";
import { BLOCK_DEFAULTS, BLOCK_LABELS, BLOCK_LIMITS, MAX_BLOCKS, PROFILE_LIMITS, SITE_DOMAIN } from "@/data/siteData";
import { createClient } from "@/lib/supabase/client";
import { createDefaultPage, loadPage, savePage } from "@/lib/pageApi";
import { copyText } from "@/lib/clipboard";
import { TEMPLATES } from "@/data/templates";
import { buildTemplateBlocks, hasRealContent, isBlockEmpty } from "@/lib/blockState";
import { getBlockTitle } from "@/lib/linkLabel";
import { deleteAccount } from "@/lib/accountApi";
import { removeFile } from "@/lib/fileApi";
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
const buildSnapshot = ({
    displayName,
    bio,
    status,
    location,
    contact,
    avatarPath,
    username,
    themeKey,
    templateId,
    isPublished,
    blocks,
}) =>
    JSON.stringify({
        templateId,
        contact,
        avatarPath,
        displayName,
        bio,
        status,
        location,
        username,
        themeKey,
        isPublished,
        blocks: blocks.map(({ id, type, title, content, meta, url, imagePath, filePath, isSample }) => ({
            isSample,
            imagePath,
            filePath,
            id,
            type,
            title,
            content,
            meta,
            url,
        })),
    });

/*
 * DOCU: Build the texts of the confirmation dialog
 * @param {Object} action - Pending action shaped as { kind, id, templateId }
 * @param {Array} blocks - Current blocks
 * @returns {{title: string, message: string, confirmLabel: string, cancelLabel?: string, confirmationPhrase?: string}} - Dialog texts
 *
 */
const getConfirmContent = (action, blocks) => {
    if (action.kind === "unpublish") {
        return {
            title: "Unpublish your page?",
            message: "Visitors will see \"Page not found\" until you publish again. Your content stays saved.",
            confirmLabel: "Unpublish",
        };
    }

    if (action.kind === "delete-account") {
        return {
            title: "Delete your account?",
            message:
                "The account, the page, and every uploaded file are deleted for good. The page link stops working right away. This cannot be undone.",
            confirmLabel: "Delete account",
            confirmationPhrase: "DELETE MY ACCOUNT",
        };
    }

    if (action.kind === "apply-template" && action.isCurrent) {
        const template = TEMPLATES.find((item) => item.id === action.templateId);

        return {
            title: `Reset the ${template.name} template?`,
            message:
                "This is the template already in use. Continuing replaces the edited blocks with the original sample blocks and resets the theme. This cannot be undone.",
            confirmLabel: "Reset template",
        };
    }

    if (action.kind === "apply-template") {
        const template = TEMPLATES.find((item) => item.id === action.templateId);
        const count = blocks.filter((block) => !block.isSample && !isBlockEmpty(block)).length;
        const imageNote = blocks.some((block) => block.imagePath || block.filePath)
            ? " Uploaded files in them are deleted too."
            : "";
        const result =
            template.blocks.length === 0
                ? "removes all your blocks"
                : "replaces your blocks with the template's sample blocks";

        return {
            title: `Use the ${template.name} template?`,
            message: `This ${result} and changes the theme. You have ${count} filled-in ${count === 1 ? "block" : "blocks"}.${imageNote} This cannot be undone.`,
            confirmLabel: "Use template",
        };
    }

    if (action.kind === "publish-sample") {
        const samples = blocks.filter((block) => block.isSample);
        const names = samples.slice(0, 4).map((block) => getBlockTitle(block));
        const more = samples.length - names.length;
        const moreText = more > 0 ? `${more} more` : "";

        return {
            title: "Wait. This page is not ready.",
            names,
            moreText,
            message: `still ${samples.length === 1 ? "has" : "have"} sample content. Sample blocks stay hidden on the live page, so visitors will see a page with missing sections, or an empty one.`,
            confirmLabel: "Publish anyway",
            cancelLabel: "Keep editing",
            isWarning: true,
        };
    }

    const block = blocks.find((item) => item.id === action.id);
    const name = block ? getBlockTitle(block) : "This block";
    const imageNote = block && (block.imagePath || block.filePath) ? " Its uploaded file will be deleted too." : "";

    return {
        title: "Delete this block?",
        message: `"${name}" will be removed from your page.${imageNote} This cannot be undone.`,
        confirmLabel: "Delete",
    };
};

function EditorPage() {
    const router = useRouter();

    const [loadStatus, setLoadStatus] = useState("loading");
    const [saveStatus, setSaveStatus] = useState("idle");
    const [publishState, setPublishState] = useState("idle");
    const [userId, setUserId] = useState(null);

    const [device, setDevice] = useState("mobile");
    const [themeKey, setThemeKey] = useState("minimal");
    const [displayName, setDisplayName] = useState("");
    const [bio, setBio] = useState("");
    const [status, setStatus] = useState("");
    const [avatarPath, setAvatarPath] = useState("");
    const [location, setLocation] = useState("");
    const [contact, setContact] = useState("");
    const [username, setUsername] = useState("");
    const [usernameError, setUsernameError] = useState("");
    const [blocks, setBlocks] = useState([]);
    const [selectedBlockId, setSelectedBlockId] = useState(null);
    const [isPublished, setIsPublished] = useState(false);
    const [toast, setToast] = useState(null);
    const [confirmAction, setConfirmAction] = useState(null);
    const [templateId, setTemplateId] = useState("");
    const activeTemplateId = templateId;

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
                setContact(page.contact);
                setUsername(page.username);
                setThemeKey(page.themeKey);
                setTemplateId(page.templateId || "");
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

        const page = {
            displayName,
            bio,
            status,
            location,
            contact,
            avatarPath,
            username,
            themeKey,
            templateId,
            isPublished,
            blocks,
        };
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
    }, [
        displayName,
        bio,
        status,
        location,
        contact,
        avatarPath,
        username,
        themeKey,
        templateId,
        isPublished,
        blocks,
        loadStatus,
        userId,
    ]);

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

    /*
     * DOCU: Delete the account, then sign out and go to the landing page
     * Auto-save is stopped first, so no save runs against a deleted profile.
     *
     */
    const handleDeleteAccount = async () => {
        setLoadStatus("deleting");
        setToast("Deleting account...");

        try {
            await saveChainRef.current;

            const supabase = createClient();

            await deleteAccount(supabase, userId);
            await supabase.auth.signOut();
            router.push("/");
            router.refresh();
        } catch (error) {
            setLoadStatus("ready");
            setToast("Could not delete the account. Try again.");
        }
    };

    const handleDeviceChange = (nextDevice) => {
        setDevice(nextDevice);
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

    const handleContactChange = (value) => {
        setContact(value.slice(0, PROFILE_LIMITS.contact));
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

        setBlocks((current) => [...current, { id, type, imagePath: "", filePath: "", isSample: false, ...defaults }]);
        setSelectedBlockId(id);
        setToast(`${BLOCK_LABELS[type] || "Block"} block added`);
    };

    const handleRemoveBlock = (id) => {
        const removed = blocks.find((block) => block.id === id);

        if (removed && removed.imagePath) {
            removeImage(createClient(), removed.imagePath);
        }

        if (removed && removed.filePath) {
            removeFile(createClient(), removed.filePath);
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
     * Fields without a limit, such as imagePath, are stored as they are.
     * @param {string} id - Block id
     * @param {string} field - Field name (title, content, meta, url, or imagePath)
     * @param {string} value - New field value
     *
     */
    const handleUpdateBlock = (id, field, value) => {
        const limit = BLOCK_LIMITS[field];
        const nextValue = limit ? value.slice(0, limit) : value;

        setBlocks((current) =>
            current.map((block) => (block.id === id ? { ...block, [field]: nextValue, isSample: false } : block))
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

        const page = {
            displayName,
            bio,
            status,
            location,
            contact,
            avatarPath,
            username,
            themeKey,
            templateId,
            isPublished: true,
            blocks,
        };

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

    /*
     * DOCU: Replace the blocks and the theme with the ones of a template
     * Images of the removed blocks are deleted from storage. New blocks start as samples.
     * @param {string} templateId - Id from TEMPLATES
     *
     */
    const applyTemplate = (templateId) => {
        const template = TEMPLATES.find((item) => item.id === templateId);

        if (!template) {
            return;
        }

        blocks.forEach((block) => {
            if (block.imagePath) {
                removeImage(createClient(), block.imagePath);
            }

            if (block.filePath) {
                removeFile(createClient(), block.filePath);
            }
        });

        setBlocks(buildTemplateBlocks(template));
        setThemeKey(template.themeKey);
        setTemplateId(templateId);
        setSelectedBlockId(null);
        setToast(`${template.name} template applied`);
    };

    /*
     * DOCU: Pick a template. Asks first when the user has put their own content in the blocks.
     * @param {string} templateId - Id from TEMPLATES
     *
     */
    const handleSelectTemplate = (templateId) => {
        if (hasRealContent(blocks)) {
            setConfirmAction({ kind: "apply-template", templateId, isCurrent: templateId === activeTemplateId });
            return;
        }

        applyTemplate(templateId);
    };

    /*
     * DOCU: Start publishing. Asks first when some blocks are still samples.
     * A bad username goes straight to the publish handler so it can show its own message.
     *
     */
    const handleRequestPublish = () => {
        const hasSamples = blocks.some((block) => block.isSample);

        if (hasSamples && !validateUsername(username) && !usernameError) {
            setConfirmAction({ kind: "publish-sample" });
            return;
        }

        handlePublish();
    };

    const handleRequestRemoveBlock = (id) => {
        setConfirmAction({ kind: "delete-block", id });
    };

    const handleRequestUnpublish = () => {
        setConfirmAction({ kind: "unpublish" });
    };

    const handleRequestDeleteAccount = () => {
        setConfirmAction({ kind: "delete-account" });
    };

    const handleCancelConfirm = () => {
        setConfirmAction(null);
    };

    /*
     * DOCU: Run the action the user confirmed in the dialog, then close it
     *
     */
    const handleConfirm = () => {
        const action = confirmAction;

        setConfirmAction(null);

        if (action.kind === "delete-block") {
            handleRemoveBlock(action.id);
        } else if (action.kind === "unpublish") {
            handleUnpublish();
        } else if (action.kind === "apply-template") {
            applyTemplate(action.templateId);
        } else if (action.kind === "publish-sample") {
            handlePublish();
        } else if (action.kind === "delete-account") {
            handleDeleteAccount();
        }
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
                isPublished={isPublished}
                publishState={publishState}
                pageHref={pageHref}
                onPublish={handleRequestPublish}
                onCopyLink={handleCopyLink}
                onUnpublish={handleRequestUnpublish}
                onDeleteAccount={handleRequestDeleteAccount}
            />

            <div className="editor__body">
                <Sidebar
                    displayName={displayName}
                    bio={bio}
                    status={status}
                    location={location}
                    contact={contact}
                    avatarPath={avatarPath}
                    onNameChange={handleNameChange}
                    onAvatarChange={setAvatarPath}
                    onBioChange={setBio}
                    onStatusChange={handleStatusChange}
                    onLocationChange={handleLocationChange}
                    onContactChange={handleContactChange}
                    themeKey={themeKey}
                    onThemeChange={handleThemeChange}
                    onSelectTemplate={handleSelectTemplate}
                    activeTemplateId={templateId}
                    blocks={blocks}
                    selectedBlockId={selectedBlockId}
                    onAddBlock={handleAddBlock}
                    onRemoveBlock={handleRequestRemoveBlock}
                    onUpdateBlock={handleUpdateBlock}
                    onMoveBlock={handleMoveBlock}
                    onToggleSelectBlock={handleToggleSelectBlock}
                    username={username}
                    usernameError={validateUsername(username) || usernameError}
                    onUsernameChange={handleUsernameChange}
                    saveStatus={saveStatus}
                    isPublished={isPublished}
                />

                <PreviewPanel
                    device={device}
                    onDeviceChange={handleDeviceChange}
                    themeKey={themeKey}
                    displayName={displayName}
                    bio={bio}
                    status={status}
                    location={location}
                    avatarPath={avatarPath}
                    contact={contact}
                    username={username}
                    blocks={blocks}
                />
            </div>

            <Toast message={toast} />

            {confirmAction && (
                <ConfirmDialog
                    {...getConfirmContent(confirmAction, blocks)}
                    isDanger={["delete-block", "apply-template", "delete-account"].includes(confirmAction.kind)}
                    onConfirm={handleConfirm}
                    onCancel={handleCancelConfirm}
                />
            )}
        </div>
    );
}

export default EditorPage;