import LandingNav from "@/components/landing/LandingNav";
import LandingHero from "@/components/landing/LandingHero";
import BlocksSection from "@/components/landing/BlocksSection";
import TemplatesSection from "@/components/landing/TemplatesSection";
import StepsSection from "@/components/landing/StepsSection";
import DetailsSection from "@/components/landing/DetailsSection";
import LandingFooter from "@/components/landing/LandingFooter"
import "@/components/landing/Landing.css";

const DESCRIPTION =
    "Klickt turns projects, videos, and socials into one page. Pick a template, edit beside a live preview, and publish in one click.";

export const metadata = {
    title: { absolute: "Klickt · One link for everything you build" },
    description: DESCRIPTION,
    alternates: { canonical: "/" },
    openGraph: {
        title: "Klickt · One link for everything you build",
        description: DESCRIPTION,
        url: "/",
        siteName: "Klickt",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Klickt · One link for everything you build",
        description: DESCRIPTION,
    },
};

function Page() {
    return (
        <div className="landing">
            <LandingNav />

            <main>
                <LandingHero />
                <BlocksSection />
                <TemplatesSection />
                <StepsSection />
                <DetailsSection />
            </main>

            <LandingFooter />
        </div>
    );
}

export default Page;