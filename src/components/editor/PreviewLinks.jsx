import PropTypes from "prop-types";
import ActionTarget from "./ActionTarget";
import Icon from "@/components/ui/Icon";
import "./PreviewLinks.css";

function PreviewLinks({ title, items, isLive = false, onNotify }) {
    const buttons = items.map((item, index) => (
        <li key={`${item.label}-${index}`}>
            <ActionTarget
                className="link-item"
                href={isLive ? item.href : ""}
                isLive={isLive}
                onClick={() => onNotify && onNotify(`${item.label} clicked (mock)`)}
            >
                <span className="link-item__text">
                    <span className="link-item__label">{item.label}</span>
                    {item.note && <span className="link-item__note">{item.note}</span>}
                </span>
                <span className="link-item__arrow"><Icon name="arrow-up-right" size={16} /></span>
            </ActionTarget>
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
            href: PropTypes.string,
        })
    ).isRequired,
    isLive: PropTypes.bool,
    onNotify: PropTypes.func,
};

export default PreviewLinks;