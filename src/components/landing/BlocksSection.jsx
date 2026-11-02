import Icon from "@/components/ui/Icon";
import { BLOCK_INFO } from "@/data/landingData";
import { MAX_BLOCKS } from "@/data/siteData";
import "./BlocksSection.css";

const COUNT_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

function BlocksSection() {
    const rows = BLOCK_INFO.map((block, index) => (
        <li key={block.name} className="blocks__row">
            <span className="blocks__number">{String(index + 1).padStart(2, "0")}</span>
            <span className="blocks__icon">
                <Icon name={block.icon} size={16} />
            </span>
            <div className="blocks__body">
                <h3 className="blocks__name">{block.name}</h3>
                <p className="blocks__text">{block.text}</p>
            </div>
        </li>
    ));

    return (
        <section id="blocks" className="landing-section">
            <div className="landing__container blocks">
                <div className="blocks__intro">
                    <p className="landing-eyebrow">Blocks</p>
                    <h2 className="landing-title serif">{COUNT_WORDS[BLOCK_INFO.length] || "Many"} blocks. Any order.</h2>
                    <p className="landing-lead">
                        A page is a list of blocks. Add them, drag to reorder, delete what is not needed. Up to{" "}
                        {MAX_BLOCKS} per page.
                    </p>
                </div>

                <ol className="blocks__list">{rows}</ol>
            </div>
        </section>
    );
}

export default BlocksSection;