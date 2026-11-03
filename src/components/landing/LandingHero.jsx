import Link from "next/link";
import ShowcasePage from "./ShowcasePage";
import { HERO_TEMPLATE_ID } from "@/data/landingData";
import { SITE_DOMAIN } from "@/data/siteData";
import "./LandingHero.css";

function LandingHero() {
    return (
        <section className="landing-hero">
            <div className="landing__container landing-hero__grid">
                <div className="landing-hero__copy">
                    <h1 className="landing-hero__title serif">
                        A mini website for <span className="landing-mark">everything</span> you build.
                    </h1>

                    <p className="landing-hero__text">
                        Klickt turns projects, videos, and socials into one mini website. Pick a template, edit
                        beside a live preview, publish in one click.
                    </p>

                    <div className="landing-hero__actions">
                        <Link href="/signup" className="landing-button">
                            Create your page
                        </Link>
                        <a href="#templates" className="landing-button landing-button--ghost">
                            See templates
                        </a>
                    </div>

                    <p className="landing-hero__note">Free to start · {SITE_DOMAIN}/yourname</p>
                </div>

                <div className="landing-hero__stage">
                    <div className="landing-hero__frame">
                        <div className="landing-hero__phone">
                            <span className="landing-hero__notch"></span>
                            <div
                                className="landing-hero__screen"
                                role="region"
                                aria-label="Example Klickt page, scrollable"
                                tabIndex={0}
                            >
                                <ShowcasePage templateId={HERO_TEMPLATE_ID} showGhosts />
                            </div>
                        </div>
                    </div>

                    <p className="landing-hero__caption">A real Klickt page. Scroll inside the phone.</p>
                </div>
            </div>
        </section>
    );
}

export default LandingHero;