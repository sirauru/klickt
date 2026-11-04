import ActionTarget from "./ActionTarget";
import Icon from "@/components/ui/Icon";
import { toContactUrl } from "@/lib/safeUrl";
import "./PreviewContact.css";

function PreviewContact({ contact, isLive = false }) {
    const href = toContactUrl(contact);

    if (!href) {
        return null;
    }

    return (
        <ActionTarget className="contact-button" href={href} isLive={isLive}>
            <Icon name="arrow-up-right" size={14} />
            Get in touch
        </ActionTarget>
    );
}

export default PreviewContact;