import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import ImageField from "./ImageField";
import LinksEditor from "./LinksEditor";
import { BLOCK_FIELDS } from "@/data/siteData";
import { guessLabel } from "@/lib/linkLabel";
import { getYouTubeId } from "@/lib/youtube";
import "./BlockEditor.css";

const LOOKUP_HINTS = {
    loading: "Reading the video title...",
    done: "Title and channel filled in from YouTube.",
    failed: "Could not read this video. Type the title yourself.",
};

function BlockEditor({ block, onUpdate }) {
    const fields = BLOCK_FIELDS[block.type] || BLOCK_FIELDS.text;
    const videoId = block.type === "youtube" ? getYouTubeId(block.url) : "";

    const [lookupStatus, setLookupStatus] = useState("idle");
    const handledIdRef = useRef(videoId);
    const onUpdateRef = useRef(onUpdate);

    useEffect(() => {
        onUpdateRef.current = onUpdate;
    });

    /*
     * Fill the title and channel when a new YouTube link is pasted.
     * The video that was already in the block when the editor opened is skipped,
     * so opening the editor never overwrites a title the user typed.
     */
    useEffect(() => {
        if (!videoId) {
            setLookupStatus("idle");
            return;
        }

        if (videoId === handledIdRef.current) {
            return;
        }

        const controller = new AbortController();

        setLookupStatus("loading");

        fetch(`/api/youtube?id=${videoId}`, { signal: controller.signal })
            .then((response) => (response.ok ? response.json() : null))
            .then((info) => {
                if (!info) {
                    setLookupStatus("failed");
                    return;
                }

                handledIdRef.current = videoId;
                onUpdateRef.current(block.id, "title", info.title);
                onUpdateRef.current(block.id, "meta", info.author);
                setLookupStatus("done");
            })
            .catch((error) => {
                if (error.name !== "AbortError") {
                    setLookupStatus("failed");
                }
            });

        return () => controller.abort();
    }, [videoId, block.id]);

    /*
     * DOCU: Render one labeled field of the block
     * @param {string} name - Block field name (title, url, content, or meta)
     * @param {string} label - Field label
     * @param {Object} options - isLong for a textarea, placeholder, and hint text under the field
     * @returns {JSX.Element} - Label with input or textarea
     *
     */
    const renderField = (name, label, { isLong = false, placeholder, hint } = {}) => {
        const id = `block-${block.id}-${name}`;
        const props = {
            id,
            placeholder,
            className: `block-editor__input ${isLong ? "block-editor__input--long" : ""}`,
            value: block[name] || "",
            onChange: (event) => onUpdate(block.id, name, event.target.value),
        };

        return (
            <div>
                <label className="block-editor__label" htmlFor={id}>
                    {label}
                </label>
                {isLong ? <textarea {...props} rows={4} /> : <input {...props} type="text" />}
                {hint && <p className="block-editor__hint">{hint}</p>}
            </div>
        );
    };

    let urlHint = fields.urlHint || "";

    if (block.type === "youtube") {
        urlHint =
            block.url && !videoId
                ? "Paste a YouTube link, like youtube.com/watch?v=..."
                : LOOKUP_HINTS[lookupStatus];
    }

    const urlField = fields.url
        ? renderField("url", fields.url, { placeholder: "https://", hint: urlHint })
        : null;

    const titleField = renderField("title", fields.title || "Title", {
        placeholder: block.type === "link" ? guessLabel(block.url) : undefined,
    });

    const imageField = fields.image ? (
        <ImageField
            label={fields.image}
            hint={fields.imageHint}
            imagePath={block.imagePath || ""}
            onChange={(path) => onUpdate(block.id, "imagePath", path)}
        />
    ) : null;

    let contentField = null;

    if (fields.editor === "links") {
        contentField = (
            <div>
                <span className="block-editor__label">Links</span>
                <LinksEditor value={block.content} onChange={(value) => onUpdate(block.id, "content", value)} />
            </div>
        );
    } else if (fields.content) {
        contentField = renderField("content", fields.content, { isLong: fields.long });
    }

    return (
        <div className="block-editor">
            {fields.urlFirst && urlField}
            {titleField}
            {imageField}
            {!fields.urlFirst && !fields.urlLast && urlField}
            {contentField}
            {fields.meta && renderField("meta", fields.meta)}
            {fields.urlLast && urlField}
        </div>
    );
}

BlockEditor.propTypes = {
    block: PropTypes.shape({
        id: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        content: PropTypes.string.isRequired,
        meta: PropTypes.string,
        url: PropTypes.string,
        imagePath: PropTypes.string,
    }).isRequired,
    onUpdate: PropTypes.func.isRequired,
};

export default BlockEditor;