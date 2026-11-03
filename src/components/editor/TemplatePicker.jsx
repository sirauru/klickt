import { useEffect, useRef, useState } from "react";
import TemplateThumb from "./TemplateThumb";
import Icon from "@/components/ui/Icon";
import { TEMPLATES } from "@/data/templates";
import "./TemplatePicker.css";

const EDGE_TOLERANCE = 2;

/*
 * DOCU: Horizontal strip of template cards
 * Swipe it on a phone, use the arrows or a trackpad on a computer. Cards snap into place.
 * @param {Function} onSelect - Called with the template id when a card is clicked
 *
 */
function TemplatePicker({ onSelect, activeId }) {
    const trackRef = useRef(null);
    const [edge, setEdge] = useState({ atStart: true, atEnd: false });

    const updateEdge = () => {
        const track = trackRef.current;

        if (!track) {
            return;
        }

        setEdge({
            atStart: track.scrollLeft <= EDGE_TOLERANCE,
            atEnd: track.scrollLeft + track.clientWidth >= track.scrollWidth - EDGE_TOLERANCE,
        });
    };

    useEffect(() => {
        updateEdge();
        window.addEventListener("resize", updateEdge);

        return () => window.removeEventListener("resize", updateEdge);
    }, []);

    /*
     * DOCU: Scroll the strip by most of its visible width
     * Uses instant movement when the visitor asked their system for less motion.
     * @param {number} direction - -1 for back, 1 for forward
     *
     */
    const handleScrollBy = (direction) => {
        const track = trackRef.current;
        const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: prefersLessMotion ? "auto" : "smooth" });
    };

    const cards = TEMPLATES.map((template) => (
        <li key={template.id} className="template-picker__item">
            <button
                type="button"
                className={`template-card ${template.id === activeId ? "template-card--active" : ""}`}
                aria-label={`Use the ${template.name} template`}
                aria-pressed={template.id === activeId}
                onClick={() => onSelect(template.id)}
            >
                {template.id === activeId && (
                    <span className="template-card__check">
                        <Icon name="check" size={10} strokeWidth={3} />
                    </span>
                )}
                <TemplateThumb template={template} />
                <span className="template-card__name">{template.name}</span>
                <span className="template-card__tagline">{template.tagline}</span>
            </button>
        </li>
    ));

    return (
        <section>
            <div className="sidebar__heading">
                <h3 className="sidebar__label">Template</h3>

                <div className="template-picker__arrows">
                    <button
                        type="button"
                        className="template-picker__arrow"
                        aria-label="Previous templates"
                        disabled={edge.atStart}
                        onClick={() => handleScrollBy(-1)}
                    >
                        <Icon name="chevron-down" size={14} className="template-picker__chevron--left" />
                    </button>
                    <button
                        type="button"
                        className="template-picker__arrow"
                        aria-label="Next templates"
                        disabled={edge.atEnd}
                        onClick={() => handleScrollBy(1)}
                    >
                        <Icon name="chevron-down" size={14} className="template-picker__chevron--right" />
                    </button>
                </div>
            </div>

            <ul className="template-picker__track" ref={trackRef} onScroll={updateEdge}>
                {cards}
            </ul>

            <p className="template-picker__hint">A starting point. Edit or delete anything.</p>
        </section>
    );
}

export default TemplatePicker;