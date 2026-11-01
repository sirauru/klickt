import PropTypes from "prop-types";
import "./PreviewTags.css";

function PreviewTags({ title, items }) {
    const chips = items.map((item, index) => (
        <li key={`${item}-${index}`} className="tag-block__chip">
            {item}
        </li>
    ));

    return (
        <section>
            {title && <h2 className="tag-block__heading">{title}</h2>}
            <ul className="tag-block__list">{chips}</ul>
        </section>
    );
}

PreviewTags.propTypes = {
    title: PropTypes.string.isRequired,
    items: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default PreviewTags;