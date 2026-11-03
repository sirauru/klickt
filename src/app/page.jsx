import LandingNav from "@/components/landing/LandingNav";
import LandingHero from "@/components/landing/LandingHero";
import BlocksSection from "@/components/landing/BlocksSection";
import TemplatesSection from "@/components/landing/TemplatesSection";
import StepsSection from "@/components/landing/StepsSection";
import DetailsSection from "@/components/landing/DetailsSection";
import FaqSection from "@/components/landing/FaqSection";
import LandingFooter from "@/components/landing/LandingFooter";
import JsonLd from "@/components/seo/JsonLd";
import { FAQS } from "@/data/landingData";
import { getSiteUrl } from "@/lib/getSiteUrl";
import "@/components/landing/Landing.css";

const DESCRIPTION =
    "Klickt turns projects, videos, and socials into one mini website. Pick a template, edit beside a live preview, and publish in one click.";

export const metadata = {
    title: { absolute: "Klickt · Mini website builder, link in bio for projects, videos, and socials" },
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
    const siteUrl = getSiteUrl();

    return (
        <div className="landing">
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@graph": [
                        { "@type": "WebSite", name: "Klickt", url: siteUrl },
                        { "@type": "Organization", name: "Klickt", url: siteUrl, logo: `${siteUrl}/icon.svg` },
                    ],
                }}
            />
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: FAQS.map((faq) => ({
                        "@type": "Question",
                        name: faq.question,
                        acceptedAnswer: { "@type": "Answer", text: faq.answer },
                    })),
                }}
            />
            <LandingNav />

            <main>
                <LandingHero />
                <BlocksSection />
                <TemplatesSection />
                <StepsSection />
                <DetailsSection />
                <FaqSection />
            </main>

            <LandingFooter />
        </div>
    );
}

export default Page;