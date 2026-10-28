import PropTypes from "prop-types";
import PreviewWork from "./PreviewWork";
import PreviewVideo from "./PreviewVideo";
import PreviewLinks from "./PreviewLinks";
import PreviewText from "./PreviewText";
import PreviewImage from "./PreviewImage";
import { splitList } from "@/lib/splitList";
import "./PreviewBlocks.css";

/*
 * DOCU: Group consecutive project blocks so they share one "Selected Work" heading
 * @param {Array} blocks - Block list from the editor state
 * @returns {Array} - Groups shaped as { key, type, items }
 *
 */
const groupBlocks = (blocks) => {
    const groups = [];
    let projectCount = 0;

    blocks.forEach((block) => {
        const last = groups[groups.length - 1];

        if (block.type === "project") {
            const item = { block, colorIndex: projectCount };

            projectCount += 1;

            if (last && last.type === "project") {
                last.items.push(item);
            } else {
                groups.push({ key: block.id, type: "project", items: [item] });
            }

            return;
        }

        groups.push({ key: block.id, type: block.type, items: [{ block }] });
    });

    return groups;
};

function PreviewBlocks({ blocks, onNotify }) {
    if (blocks.length === 0) {
        return <p className="preview-empty">No blocks yet. Add one from the sidebar.</p>;
    }

    const sections = groupBlocks(blocks).map((group) => {
        const first = group.items[0].block;

        switch (group.type) {
            case "project":
                return <PreviewWork key={group.key} items={group.items} onNotify={onNotify} />;
            case "youtube":
                return (
                    <PreviewVideo
                        key={group.key}
                        title={first.title}
                        details={first.content}
                        onNotify={onNotify}
                    />
                );
            case "links":
                return (
                    <PreviewLinks
                        key={group.key}
                        title={first.title}
                        items={splitList(first.content).map((label) => ({ label, note: "" }))}
                        onNotify={onNotify}
                    />
                );
            case "link":
                return (
                    <PreviewLinks
                        key={group.key}
                        title=""
                        items={[{ label: first.title || "Untitled link", note: first.content }]}
                        onNotify={onNotify}
                    />
                );
            case "image":
                return <PreviewImage key={group.key} title={first.title} caption={first.content} />;
            default:
                return <PreviewText key={group.key} title={first.title} content={first.content} />;
        }
    });

    return <>{sections}</>;
}

PreviewBlocks.propTypes = {
    blocks: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            type: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired,
            content: PropTypes.string.isRequired,
        })
    ).isRequired,
    onNotify: PropTypes.func.isRequired,
};

export default PreviewBlocks;