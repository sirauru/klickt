import Link from "next/link";
import PropTypes from "prop-types";
import { LEGAL_UPDATED, SITE_NAME } from "@/data/siteData";
import "./LegalPage.css";

/*
 * DOCU: Turn a section body into paragraphs and bullet lists
 * @param {Array} body - Strings are paragraphs. Arrays are bullet lists.
 * @returns {Array<JSX.Element>} - Elements to render
 *
 */
const renderBody = (body) =>
    body.map((item, index) => {
        if (Array.isArray(item)) {
            return (
                <ul key={index} className="legal__list">
                    {item.map((text) => (
                        <li key={text}>{text}</li>
                    ))}
                </ul>
            );
        }

        return <p key={index}>{item}</p>;
    });

function LegalPage({ title, intro, sections, showDate = true, children }) {
    const blocks = sections.map((section) => (
        <section key={section.heading} id={section.id} className="legal__section">
            <h2 className="legal__heading">{section.heading}</h2>
            {renderBody(section.body)}
        </section>
    ));

    return (
        <div className="legal">
            <header className="legal__header">
                <div className="legal__header-inner">
                    <Link href="/" className="legal__brand" aria-label={`${SITE_NAME} home`}>
                        <span className="legal__logo">K</span>
                        <span className="legal__name">{SITE_NAME}</span>
                    </Link>

                    <Link href="/signup" className="legal__cta">
                        Create your page
                    </Link>
                </div>
            </header>

            <main className="legal__main">
                <nav aria-label="Breadcrumb">
                    <ol className="legal__crumbs">
                        <li>
                            <Link href="/">Home</Link>
                        </li>
                        <li aria-current="page">{title}</li>
                    </ol>
                </nav>

                <h1 className="legal__title serif">{title}</h1>
                {showDate && <p className="legal__date">Last updated {LEGAL_UPDATED}</p>}
                <p className="legal__intro">{intro}</p>

                {children}

                {blocks}
            </main>

            <footer className="legal__footer">
                <nav aria-label="Legal">
                    <ul className="legal__footer-links">
                        <li>
                            <Link href="/privacy">Privacy</Link>
                        </li>
                        <li>
                            <Link href="/terms">Terms</Link>
                        </li>
                        <li>
                            <Link href="/support">Support</Link>
                        </li>
                    </ul>
                </nav>
            </footer>
        </div>
    );
}

LegalPage.propTypes = {
    title: PropTypes.string.isRequired,
    intro: PropTypes.string.isRequired,
    sections: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string,
            heading: PropTypes.string.isRequired,
            body: PropTypes.array.isRequired,
        })
    ).isRequired,
    showDate: PropTypes.bool,
    children: PropTypes.node,
};

export default LegalPage;