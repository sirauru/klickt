import { DETAILS } from "@/data/landingData";
import "./DetailsSection.css";

function DetailsSection() {
    const items = DETAILS.map((detail) => (
        <li key={detail.title} className="details__item">
            <h3 className="details__name">{detail.title}</h3>
            <p className="details__text">{detail.text}</p>
        </li>
    ));

    return (
        <section className="landing-section details">
            <div className="landing__container">
                <p className="landing-eyebrow">Small details</p>
                <h2 className="landing-title serif">The boring parts are handled.</h2>

                <ul className="details__list">{items}</ul>
            </div>
        </section>
    );
}

export default DetailsSection;