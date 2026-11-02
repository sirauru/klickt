import Link from "next/link";
import { NAV_LINKS } from "@/data/landingData";
import { SITE_NAME } from "@/data/siteData";
import "./LandingNav.css";

function LandingNav() {
    const links = NAV_LINKS.map((item) => (
        <li key={item.href}>
            <a className="landing-nav__link" href={item.href}>
                {item.label}
            </a>
        </li>
    ));

    return (
        <header className="landing-nav">
            <div className="landing__container landing-nav__inner">
                <Link href="/" className="landing-nav__brand" aria-label={`${SITE_NAME} home`}>
                    <span className="landing-nav__logo">K</span>
                    <span className="landing-nav__name">{SITE_NAME}</span>
                </Link>

                <nav className="landing-nav__menu" aria-label="Main">
                    <ul className="landing-nav__links">{links}</ul>
                </nav>

                <div className="landing-nav__actions">
                    <Link href="/login" className="landing-nav__login">
                        Log in
                    </Link>
                    <Link href="/signup" className="landing-button landing-button--small">
                        Sign up
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default LandingNav;