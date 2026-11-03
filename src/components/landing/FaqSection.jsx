import { FAQS } from "@/data/landingData";
import "./FaqSection.css";

/*
 * DOCU: Question and answer list for the landing page
 * Uses the native details element, so it opens and closes with no JavaScript.
 * The same FAQS data feeds the FAQPage structured data in the page.
 *
 */
function FaqSection() {
    const items = FAQS.map((faq) => (
        <li key={faq.question} className="faq__item">
            <details className="faq__details">
                <summary className="faq__question">{faq.question}</summary>
                <p className="faq__answer">{faq.answer}</p>
            </details>
        </li>
    ));

    return (
        <section id="faq" className="landing-section faq">
            <div className="landing__container faq__grid">
                <div className="faq__intro">
                    <p className="landing-eyebrow">FAQ</p>
                    <h2 className="landing-title serif">Questions, answered.</h2>
                    <p className="landing-lead">Anything else goes to the Support page.</p>
                </div>

                <ul className="faq__list">{items}</ul>
            </div>
        </section>
    );
}

export default FaqSection;