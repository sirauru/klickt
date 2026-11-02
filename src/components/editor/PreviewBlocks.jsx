import PropTypes from "prop-types";
import PreviewFile from "./PreviewFile";
import PreviewGhost from "./PreviewGhost";
import PreviewWork from "./PreviewWork";
import PreviewVideo from "./PreviewVideo";
import PreviewLinks from "./PreviewLinks";
import PreviewList from "./PreviewList";
import PreviewTags from "./PreviewTags";
import PreviewText from "./PreviewText";
import PreviewImage from "./PreviewImage";
import { isBlockEmpty } from "@/lib/blockState";
import { resolveIcon } from "@/lib/linkIcons";
import { guessLabel } from "@/lib/linkLabel";
import { parseLinks } from "@/lib/parseLinks";
import { parseListItems } from "@/lib/parseList";
import { toSafeUrl } from "@/lib/safeUrl";
import { splitList } from "@/lib/splitList";
import "./PreviewBlocks.css";

/*
 * DOCU: Group the blocks into sections to draw
 * Consecutive project blocks share one "Selected Work" heading. In the editor an empty block
 * becomes a skeleton card. On the live page empty blocks are left out.
 * @param {Array} blocks - Editor blocks
 * @param {boolean} isLive - True on the public page
 * @returns {Array} - Groups shaped as { key, type, items }
 *
 */
const groupBlocks = (blocks, isLive) => {
    const groups = [];
    let projectCount = 0;

    blocks.forEach((block) => {
        const isEmpty = isBlockEmpty(block, isLive);

        if (isEmpty) {
            if (!isLive) {
                groups.push({ key: block.id, type: "ghost", items: [{ block }] });
            }

            return;
        }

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

function PreviewBlocks({ blocks, isLive = false }) {
    const groups = groupBlocks(blocks, isLive);

    if (groups.length === 0) {
        return isLive ? null : <p className="preview-empty">No blocks yet. Add one from the sidebar.</p>;
    }

    const sections = groups.map((group) => {
        const first = group.items[0].block;

        switch (group.type) {
            case "ghost":
                return <PreviewGhost key={group.key} block={first} />;
            case "project":
                return <PreviewWork key={group.key} items={group.items} isLive={isLive} />;
            case "youtube":
                return (
                    <PreviewVideo
                        key={group.key}
                        title={first.title}
                        details={first.meta}
                        url={first.url}
                        isLive={isLive}
                    />
                );
            case "links":
                return (
                    <PreviewLinks
                        key={group.key}
                        title={first.title}
                        items={parseLinks(first.content)
                            .filter((item) => !isLive || item.url)
                            .map((item) => ({
                                label: item.label,
                                note: "",
                                href: item.url,
                                icon: item.icon,
                            }))}
                        isLive={isLive}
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
                                icon: resolveIcon(first.meta, first.url).key,
                            },
                        ]}
                        isLive={isLive}
                    />
                );
            case "list":
                return <PreviewList key={group.key} title={first.title} rows={parseListItems(first.content)} />;
            case "tags":
                return <PreviewTags key={group.key} title={first.title} items={splitList(first.content)} />;
            case "file":
                return (
                    <PreviewFile
                        key={group.key}
                        title={first.title}
                        description={first.content}
                        size={first.meta}
                        filePath={first.filePath}
                        isLive={isLive}
                    />
                );
            case "image":
                return (
                    <PreviewImage
                        key={group.key}
                        title={first.title}
                        caption={first.content}
                        imagePath={first.imagePath}
                    />
                );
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
};

export default PreviewBlocks;