import PropTypes from "prop-types";
import { PROJECT_COLORS } from "@/data/siteData";
import { splitList } from "@/lib/splitList";
import "./PreviewWork.css";

function PreviewWork({ items, onNotify }) {
    const cards = items.map(({ block, colorIndex }) => {
        const title = block.title || "Untitled";
        const color = PROJECT_COLORS[colorIndex % PROJECT_COLORS.length];

        const tags = splitList(block.content).map((tag, index) => (
            <span key={`${tag}-${index}`} className="work-card__tag">
                {tag}
            </span>
        ));

        return (
            <li key={block.id}>
                <button
                    type="button"
                    className="work-card"
                    onClick={() => onNotify(`${title} opened (mock)`)}
                >
                    <span className="work-card__thumb" style={{ background: color }}>
                        {title.charAt(0).toUpperCase()}
                    </span>

                    <span className="work-card__body">
                        <span className="work-card__top">
                            <span className="work-card__title">{title}</span>
                            {block.meta && <span className="work-card__year">{block.meta}</span>}
                        </span>
                        <span className="work-card__tags">{tags}</span>
                        <span className="work-card__cta">
                            View case study <span>→</span>
                        </span>
                    </span>
                </button>
            </li>
        );
    });

    return (
        <section>
            <div className="work__heading">
                <h2 className="work__label">Selected Work</h2>
                <span className="work__count">
                    {items.length} {items.length === 1 ? "project" : "projects"}
                </span>
            </div>

            <ul className="work__list">{cards}</ul>
        </section>
    );
}

PreviewWork.propTypes = {
    items: PropTypes.arrayOf(
        PropTypes.shape({
            block: PropTypes.shape({
                id: PropTypes.string.isRequired,
                title: PropTypes.string.isRequired,
                content: PropTypes.string.isRequired,
                meta: PropTypes.string,
            }).isRequired,
            colorIndex: PropTypes.number.isRequired,
        })
    ).isRequired,
    onNotify: PropTypes.func.isRequired,
};

export default PreviewWork;