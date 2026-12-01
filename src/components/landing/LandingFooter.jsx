import Link from "next/link";
import { SITE_DOMAIN } from "@/data/siteData";
import "./LandingFooter.css";

function LandingFooter() {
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