import LegalPage from "@/components/legal/LegalPage";
import { SUPPORT } from "@/data/legalData";
import { SUPPORT_EMAIL } from "@/data/siteData";

export const metadata = {
    title: { absolute: "Support · Klickt" },
    description: "Help with Klickt accounts, pages, uploads, and reports.",
    alternates: { canonical: "/support" },
};

function SupportPage() {
    return (
        <LegalPage title={SUPPORT.title} intro={SUPPORT.intro} sections={SUPPORT.sections} showDate={false}>
            <div className="legal__contact">
                <p className="legal__contact-label">Email</p>
                <a className="legal__contact-mail" href={`mailto:${SUPPORT_EMAIL}`}>
                    {SUPPORT_EMAIL}
                </a>
                <p className="legal__contact-note">Replies come by email. Include the account address.</p>
            </div>
        </LegalPage>
    );
}

export default SupportPage;