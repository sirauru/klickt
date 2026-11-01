import { guessLabel } from "./linkLabel";
import { parseLinkRows } from "./parseLinks";
import { parseListItems } from "./parseList";

/*
 * DOCU: Build the gray summary line shown under a block title in the sidebar
 * @param {Object} block - Editor block
 * @returns {string} - Short text
 *
 */
export function getBlockSummary(block) {
    switch (block.type) {
        case "links":
            return parseLinkRows(block.content)
                .map((row) => row.label.trim() || guessLabel(row.url))
                .filter(Boolean)
                .join(", ");
        case "list":
            return parseListItems(block.content)
                .map((item) => item.label || item.detail)
                .join(", ");
        case "link":
            return block.url || block.content;
        default:
            return block.content || block.url || block.meta;
    }
}