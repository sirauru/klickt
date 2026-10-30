import PropTypes from "prop-types";
import ActionTarget from "./ActionTarget";
import Icon from "@/components/ui/Icon";
import { toSafeUrl } from "@/lib/safeUrl";
import "./PreviewContact.css";

function PreviewContact({ contact, isLive = false }) {
    const href = toSafeUrl(contact);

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

PreviewContact.propTypes = {
    contact: PropTypes.string,
    isLive: PropTypes.bool,
};

export default PreviewContact;