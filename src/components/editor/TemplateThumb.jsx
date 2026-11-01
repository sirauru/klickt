import PropTypes from "prop-types";
import { THEMES } from "@/data/siteData";
import { getThemeStyle } from "@/lib/themeStyle";
import "./ThemeScope.css";
import "./TemplateThumb.css";

const MAX_SHAPES = 5;

/*
 * DOCU: Draw a tiny wireframe for one block type
 * The shapes are not stock art. They come from the blocks of the template, in the same order.
 * @param {string} type - Block type
 * @param {number} index - Position, used as the key
 * @returns {JSX.Element} - Wireframe shape
 *
 */
const renderShape = (type, index) => {
    switch (type) {
        case "links":
            return (
                <span key={index} className="tt tt--rows">
                    <i></i>
                    <i></i>
                    <i></i>
                </span>
            );
        case "link":
            return (
                <span key={index} className="tt tt--rows">
                    <i></i>
                </span>
            );
        case "project":
            return (
                <span key={index} className="tt tt--project">
                    <b></b>
                    <span>
                        <i></i>
                        <i></i>
                    </span>
                </span>
            );
        case "youtube":
            return (
                <span key={index} className="tt tt--video">
                    <b></b>
                </span>
            );
        case "image":
            return <span key={index} className="tt tt--image"></span>;
        case "list":
            return (
                <span key={index} className="tt tt--list">
                    <i></i>
                    <i></i>
                    <i></i>
                </span>
            );
        case "tags":
            return (
                <span key={index} className="tt tt--tags">
                    <i></i>
                    <i></i>
                    <i></i>
                </span>
            );
        default:
            return (
                <span key={index} className="tt tt--text">
                    <i></i>
                    <i></i>
                    <i></i>
                </span>
            );
    }
};

function TemplateThumb({ template }) {
    const theme = THEMES[template.themeKey] || THEMES.minimal;
    const isBlank = template.blocks.length === 0;

    return (
        <span className="template-thumb theme-scope" style={getThemeStyle(theme)} aria-hidden="true">
            <span className="template-thumb__avatar"></span>
            <span className="template-thumb__name"></span>

            {isBlank ? (
                <span className="template-thumb__blank"></span>
            ) : (
                <span className="template-thumb__body">
                    {template.blocks.slice(0, MAX_SHAPES).map((block, index) => renderShape(block.type, index))}
                </span>
            )}
        </span>
    );
}

TemplateThumb.propTypes = {
    template: PropTypes.shape({
        themeKey: PropTypes.string.isRequired,
        blocks: PropTypes.array.isRequired,
    }).isRequired,
};

export default TemplateThumb;