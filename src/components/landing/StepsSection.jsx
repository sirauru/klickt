import { STEPS } from "@/data/landingData";
import "./StepsSection.css";

function StepsSection() {
    const items = STEPS.map((step, index) => (
        <li key={step.title} className="steps__item">
            <span className="steps__number serif">{index + 1}</span>
            <h3 className="steps__name">{step.title}</h3>
            <p className="steps__text">{step.text}</p>
        </li>
    ));

    return (
        <section id="how" className="landing-section">
            <div className="landing__container">
                <p className="landing-eyebrow">How it works</p>
                <h2 className="landing-title serif">Three steps. No setup.</h2>

                <ol className="steps__list">{items}</ol>
            </div>
        </section>
    );
}

export default StepsSection;