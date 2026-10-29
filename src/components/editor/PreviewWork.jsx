import PropTypes from "prop-types";
import ActionTarget from "./ActionTarget";
import Icon from "@/components/ui/Icon";
import { PROJECT_COLORS } from "@/data/siteData";
import { getImageUrl } from "@/lib/imageUrl";
import { getActionLabel } from "@/lib/linkLabel";
import { splitList } from "@/lib/splitList";
import { toSafeUrl } from "@/lib/safeUrl";
import "./PreviewWork.css";

function PreviewWork({ items, isLive = false, onNotify }) {
    const cards = items.map(({ block, colorIndex }) => {
        const title = block.title || "Untitled";
        const color = PROJECT_COLORS[colorIndex % PROJECT_COLORS.length];
        const href = isLive ? toSafeUrl(block.url) : "";
        const imageUrl = getImageUrl(block.imagePath);

        const tags = splitList(block.content).map((tag, index) => (
            <span key={`${tag}-${index}`} className="work-card__tag">
                {tag}
            </span>
        ));

        return (
            <li key={block.id}>
                <ActionTarget
                    className="work-card"
                    href={href}
                    isLive={isLive}
                    onClick={() => onNotify && onNotify(`${title} opened (mock)`)}
                >
                    <span className="work-card__thumb" style={imageUrl ? undefined : { background: color }}>
                        {imageUrl ? (
                            <img className="work-card__image" src={imageUrl} alt="" loading="lazy" />
                        ) : (
                            title.charAt(0).toUpperCase()
                        )}
                    </span>

                    <span className="work-card__body">
                        <span className="work-card__top">
                            <span className="work-card__title">{title}</span>
                            {block.meta && <span className="work-card__year">{block.meta}</span>}
                        </span>
                        <span className="work-card__tags">{tags}</span>
                        {(!isLive || href) && (
                            <span className="work-card__cta">
                                {getActionLabel(block.url)} <Icon name="arrow-right" size={12} />
                            </span>
                        )}
                    </span>
                </ActionTarget>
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
                url: PropTypes.string,
                imagePath: PropTypes.string,
            }).isRequired,
            colorIndex: PropTypes.number.isRequired,
        })
    ).isRequired,
    isLive: PropTypes.bool,
    onNotify: PropTypes.func,
};

export default PreviewWork;