import PropTypes from "prop-types";
import PreviewWork from "./PreviewWork";
import PreviewVideo from "./PreviewVideo";
import PreviewLinks from "./PreviewLinks";
import PreviewText from "./PreviewText";
import PreviewImage from "./PreviewImage";
import { parseLinks } from "@/lib/parseLinks";
import { guessLabel } from "@/lib/linkLabel";
import { toSafeUrl } from "@/lib/safeUrl";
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

function PreviewBlocks({ blocks, isLive = false, onNotify }) {
    if (blocks.length === 0) {
        return isLive ? null : <p className="preview-empty">No blocks yet. Add one from the sidebar.</p>;
    }

    const sections = groupBlocks(blocks).map((group) => {
        const first = group.items[0].block;

        switch (group.type) {
            case "project":
                return <PreviewWork key={group.key} items={group.items} isLive={isLive} onNotify={onNotify} />;
            case "youtube":
                return (
                    <PreviewVideo
                        key={group.key}
                        title={first.title}
                        details={first.meta}
                        url={first.url}
                        isLive={isLive}
                        onNotify={onNotify}
                    />
                );
            case "links":
                return (
                    <PreviewLinks
                        key={group.key}
                        title={first.title}
                        items={parseLinks(first.content).map((item) => ({
                            label: item.label,
                            note: "",
                            href: item.url,
                        }))}
                        isLive={isLive}
                        onNotify={onNotify}
                    />
                );
            case "link":
                return (
                    <PreviewLinks
                        key={group.key}
                        title=""
                        items={[
                            {
                                label: first.title || guessLabel(first.url) || "Untitled link",
                                note: first.content,
                                href: toSafeUrl(first.url),
                            },
                        ]}
                        isLive={isLive}
                        onNotify={onNotify}
                    />
                );
            case "image":
                return <PreviewImage key={group.key} title={first.title} caption={first.content} imagePath={first.imagePath} />;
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
    isLive: PropTypes.bool,
    onNotify: PropTypes.func,
};

export default PreviewBlocks;