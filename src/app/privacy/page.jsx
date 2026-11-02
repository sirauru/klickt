import LegalPage from "@/components/legal/LegalPage";
import { PRIVACY } from "@/data/legalData";

export const metadata = {
    title: { absolute: "Privacy Policy · Klickt" },
    description: "What Klickt stores, what becomes public, and who handles the data.",
    alternates: { canonical: "/privacy" },
};

function PrivacyPage() {
    return <LegalPage title={PRIVACY.title} intro={PRIVACY.intro} sections={PRIVACY.sections} />;
}

export default PrivacyPage;