import PropTypes from "prop-types";
import "./PreviewList.css";

function PreviewList({ title, rows }) {
    const items = rows.map((row, index) => (
        <li key={`${row.label}-${index}`} className="list-block__row">
            {row.label && <span className="list-block__label-text">{row.label}</span>}
            {row.detail && <span className="list-block__detail">{row.detail}</span>}
        </li>
    ));

    return (
        <section>
            {title && <h2 className="list-block__heading">{title}</h2>}
            <ul className="list-block__card">{items}</ul>
        </section>
    );
}

PreviewList.propTypes = {
    title: PropTypes.string.isRequired,
    rows: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            detail: PropTypes.string.isRequired,
        })
    ).isRequired,
};

export default PreviewList;