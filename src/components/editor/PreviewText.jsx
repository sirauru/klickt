import "./PreviewText.css";

function PreviewText({ title, content }) {
    return (
        <section>
            {title && <h2 className="text-block__label">{title}</h2>}
            <p className="text-block__body">{content}</p>
        </section>
    );
}

export default PreviewText;