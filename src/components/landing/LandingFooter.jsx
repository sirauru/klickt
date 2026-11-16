import Link from "next/link";
import { SITE_DOMAIN } from "@/data/siteData";
import "./LandingFooter.css";

function LandingFooter() {
    const usefulLinks = [
        { label: "Certify", href: "https://certify-free-online.vercel.app/" },
        { label: "Debounce", href: "https://debounce-jcs.vercel.app/" },
    ];

    return (
        <footer className="landing-footer">
            <div className="landing__container">
                <div className="landing-footer__cta">
                    <h2 className="landing-footer__title serif">
                        Build a mini website. <span className="landing-footer__accent">Share the link.</span>
                    </h2>

                    <Link href="/signup" className="landing-footer__button">
                        Create your page
                    </Link>

                    <p className="landing-footer__note">{SITE_DOMAIN}/yourname</p>
                </div>

                <div className="landing-footer__bar">
                    <p className="landing-footer__brand">© 2026 JCS</p>

                    <nav aria-label="Account" className="landing-footer__nav">
                        <ul className="landing-footer__links">
                            <li className="landing-footer__other">
                                <span className="landing-footer__other-label">Other useful links:</span>
                                <ul className="landing-footer__other-links">
                                    {usefulLinks.map(({ label, href }) => (
                                        <li key={href}>
                                            <a href={href} target="_blank" rel="noopener noreferrer">
                                                {label}
                                                <svg
                                                    width="9"
                                                    height="9"
                                                    viewBox="0 0 10 10"
                                                    fill="none"
                                                    aria-hidden="true"
                                                >
                                                    <path
                                                        d="M3 1.5H8.5V7M8.5 1.5L1.5 8.5"
                                                        stroke="currentColor"
                                                        strokeWidth="1.25"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                            <li>
                                <Link href="/privacy">Privacy</Link>
                            </li>
                            <li>
                                <Link href="/terms">Terms</Link>
                            </li>
                            <li>
                                <Link href="/support">Support</Link>
                            </li>
                            <li>
                                <Link href="/login">Log in</Link>
                            </li>
                            <li>
                                <Link href="/signup">Sign up</Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </footer>
    );
}

export default LandingFooter;