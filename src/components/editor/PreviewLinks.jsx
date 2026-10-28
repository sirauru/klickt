import PropTypes from "prop-types";
import "./PreviewLinks.css";

function PreviewLinks({ title, items, onNotify }) {
    const buttons = items.map((item, index) => (
        <li key={`${item.label}-${index}`}>
            <button
                type="button"
                className="link-item"
                onClick={() => onNotify(`${item.label} clicked (mock)`)}
            >
                <span className="link-item__text">
                    <span className="link-item__label">{item.label}</span>
                    {item.note && <span className="link-item__note">{item.note}</span>}
                </span>
                <span className="link-item__arrow">↗</span>
            </button>
        </li>
    ));

    return (
        <section>
            {title && <h2 className="link-list__label">{title}</h2>}
            <ul className="link-list">{buttons}</ul>
        </section>
    );
}

PreviewLinks.propTypes = {
    title: PropTypes.string.isRequired,
    items: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            note: PropTypes.string,
        })
    ).isRequired,
    onNotify: PropTypes.func.isRequired,
};

export default PreviewLinks;