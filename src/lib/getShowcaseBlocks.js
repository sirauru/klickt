const SKIPPED_TYPES = ["youtube", "image", "file"];

/*
 * DOCU: Turn a template into blocks for the landing page previews
 * Ids are fixed, not random, so the page can render at build time.
 * Video and image blocks are left out because they have no media yet.
 * @param {Object} template - Template from TEMPLATES
 * @returns {Array} - Blocks for PreviewBlocks
 *
 */
export function getShowcaseBlocks(template) {
    return template.blocks
        .filter((block) => !SKIPPED_TYPES.includes(block.type))
        .map((block, index) => ({
            imagePath: "",
            filePath: "",
            ...block,
            id: `${template.id}-${index}`,
            isSample: false,
        }));
}