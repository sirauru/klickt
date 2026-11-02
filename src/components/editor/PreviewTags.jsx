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

export default PreviewTags;