import { getFileUrl } from "./fileUrl";
import { getImageUrl } from "./imageUrl";
import { parseLinks } from "./parseLinks";
import { parseListItems } from "./parseList";
import { splitList } from "./splitList";
import { toSafeUrl } from "./safeUrl";

/*
 * DOCU: Check if a block has nothing to show yet
 * In the editor a Socials row counts when it has a label. On the live page it also needs a link.
 * @param {Object} block - Editor block
 * @param {boolean} isLive - True on the public page
 * @returns {boolean} - True when the block is empty
 *
 */
export function isBlockEmpty(block, isLive = false) {
    switch (block.type) {
        case "link":
        case "youtube":
            return !toSafeUrl(block.url);
        case "links": {
            const items = parseLinks(block.content);

            return isLive ? !items.some((item) => item.url) : items.length === 0;
        }
        case "list":
            return parseListItems(block.content).length === 0;
        case "tags":
            return splitList(block.content).length === 0;
        case "image":
            return !getImageUrl(block.imagePath);
        case "file":
            return !getFileUrl(block.filePath);
        case "text":
            return !block.content.trim();
        case "project":
            return !block.title.trim() && !block.content.trim() && !getImageUrl(block.imagePath);
        default:
            return false;
    }
}

/*
 * DOCU: Check if the user has put their own work in any block
 * Sample blocks and empty blocks do not count.
 * @param {Array} blocks - Editor blocks
 * @returns {boolean} - True when at least one block is the user's own content
 *
 */
export function hasRealContent(blocks) {
    return blocks.some((block) => !block.isSample && !isBlockEmpty(block));
}

/*
 * DOCU: Turn a template into new editor blocks
 * Every block gets a fresh id and is marked as sample until the user edits it.
 * @param {Object} template - Template from TEMPLATES
 * @returns {Array} - Editor blocks
 *
 */
export function buildTemplateBlocks(template) {
    return template.blocks.map((block) => ({
        imagePath: "",
        filePath: "",
        ...block,
        id: crypto.randomUUID(),
        isSample: true,
    }));
}