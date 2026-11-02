import ShowcasePage from "./ShowcasePage";
import TemplatesTrack from "./TemplatesTrack";
import { SHOWCASE_TEMPLATE_IDS } from "@/data/landingData";
import { TEMPLATES } from "@/data/templates";
import "./TemplatesSection.css";

function TemplatesSection() {
    const templates = SHOWCASE_TEMPLATE_IDS.map((id) => TEMPLATES.find((template) => template.id === id)).filter(
        Boolean
    );

    const cards = templates.map((template) => (
        <li key={template.id} className="templates__item">
            <figure>
                <div className="templates__thumb" aria-hidden="true" inert>
                    <div className="templates__scale">
                        <ShowcasePage templateId={template.id} />
                    </div>
                </div>

                <figcaption className="templates__caption">
                    <span className="templates__name">{template.name}</span>
                    <span className="templates__tagline">{template.tagline}</span>
                </figcaption>
            </figure>
        </li>
    ));

    return (
        <section id="templates" className="landing-section templates">
            <div className="landing__container">
                <p className="landing-eyebrow">Templates</p>
                <h2 className="landing-title serif">Start from a page, not a blank one.</h2>
                <p className="landing-lead">
                    Each template is a real Klickt page with its own theme. Swap the text, drop what is not needed, add
                    what is.
                </p>
            </div>

            <div className="landing__container">
                <TemplatesTrack>{cards}</TemplatesTrack>
            </div>
        </section>
    );
}

export default TemplatesSection;