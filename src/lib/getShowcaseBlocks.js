const SKIPPED_TYPES = ["youtube", "image", "file"];
const PLACEHOLDER_VIDEO_URL = "https://example.com/video";

/*
 * DOCU: Turn a template into blocks for the landing page previews
 * Ids are fixed, not random, so the page can render at build time.
 * Video and image blocks are left out because they have no media yet.
 * @param {Object} template - Template from TEMPLATES
 * @param {boolean} keepEmpty - True to keep video, image, and file blocks, which draw as skeleton cards
 * @returns {Array} - Blocks for PreviewBlocks
 *
 */
export function getShowcaseBlocks(template, keepEmpty = false) {
    return template.blocks
        .filter((block) => keepEmpty || !SKIPPED_TYPES.includes(block.type))
        .map((block, index) => ({
            imagePath: "",
            filePath: "",
            ...block,
            url: keepEmpty && block.type === "youtube" ? PLACEHOLDER_VIDEO_URL : block.url,
            id: `${template.id}-${index}`,
            isSample: false,
        }));
}