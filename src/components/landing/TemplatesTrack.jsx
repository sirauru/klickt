"use client";

import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import Icon from "@/components/ui/Icon";

const EDGE_TOLERANCE = 2;

/*
 * DOCU: Scrolling row of template cards with Prev and Next buttons
 * The cards are passed in as children, so they stay server rendered.
 * Uses instant movement when the visitor asked their system for less motion.
 * @param {ReactNode} children - Template list items
 *
 */
function TemplatesTrack({ children }) {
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
     * DOCU: Scroll the row by most of its visible width
     * @param {number} direction - -1 for back, 1 for forward
     *
     */
    const handleScrollBy = (direction) => {
        const track = trackRef.current;
        const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: prefersLessMotion ? "auto" : "smooth" });
    };

    return (
        <>
            <div className="templates__controls">
                <button
                    type="button"
                    className="templates__arrow"
                    aria-label="Previous templates"
                    disabled={edge.atStart}
                    onClick={() => handleScrollBy(-1)}
                >
                    <Icon name="arrow-right" size={16} className="templates__arrow-icon--back" />
                </button>
                <button
                    type="button"
                    className="templates__arrow"
                    aria-label="Next templates"
                    disabled={edge.atEnd}
                    onClick={() => handleScrollBy(1)}
                >
                    <Icon name="arrow-right" size={16} />
                </button>
            </div>

            <ul
                ref={trackRef}
                className="templates__track"
                tabIndex={0}
                aria-label="Template previews"
                onScroll={updateEdge}
            >
                {children}
            </ul>
        </>
    );
}

TemplatesTrack.propTypes = {
    children: PropTypes.node.isRequired,
};

export default TemplatesTrack;