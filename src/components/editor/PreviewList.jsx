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

export default PreviewList;