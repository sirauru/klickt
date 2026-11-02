import LegalPage from "@/components/legal/LegalPage";
import { TERMS } from "@/data/legalData";

export const metadata = {
    title: { absolute: "Terms of Use · Klickt" },
    description: "The rules for creating and publishing a page on Klickt.",
    alternates: { canonical: "/terms" },
};

function TermsPage() {
    return <LegalPage title={TERMS.title} intro={TERMS.intro} sections={TERMS.sections} />;
}

export default TermsPage;