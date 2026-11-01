"use client";

import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { copyText } from "@/lib/clipboard";
import "./MailLink.css";

const EMAIL_PATTERN = /^[^\s@/?#]+@[^\s@/?#]+\.[^\s@/?#]+$/;

/*
 * DOCU: Read the email address out of a mailto link
 * @param {string} href - Link such as "mailto:you@example.com"
 * @returns {string} - Email address, or "" when the link is not a plain email
 *
 */
const getEmail = (href) => {
    const raw = href.slice("mailto:".length).split("?")[0];

    try {
        const email = decodeURIComponent(raw);

        return EMAIL_PATTERN.test(email) ? email : "";
    } catch (error) {
        return "";
    }
};

/*
 * DOCU: Email button that opens a menu with Gmail, Outlook, the default mail app, and copy
 * A plain mailto link does nothing on devices without a mail app. The menu always has a way out.
 * @param {string} href - mailto link
 * @param {string} className - Class of the button, so it looks like the card it replaces
 *
 */
function MailLink({ href, className, children }) {
    const wrapRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const [isCopied, setIsCopied] = useState(false);
    const email = getEmail(href);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handlePointerDown = (event) => {
            if (wrapRef.current && !wrapRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("touchstart", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("touchstart", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isCopied) {
            return;
        }

        const timer = setTimeout(() => setIsCopied(false), 1500);

        return () => clearTimeout(timer);
    }, [isCopied]);

    if (!email) {
        return (
            <a className={className} href={href}>
                {children}
            </a>
        );
    }

    const encoded = encodeURIComponent(email);

    const handleCopy = async () => {
        const copied = await copyText(email);

        if (copied) {
            setIsCopied(true);
        }
    };

    return (
        <div className="mail-link" ref={wrapRef}>
            <button
                type="button"
                className={className}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((current) => !current)}
            >
                {children}
            </button>

            {isOpen && (
                <div className="mail-link__menu" role="menu">
                    <p className="mail-link__email">{email}</p>
                    <a
                        role="menuitem"
                        className="mail-link__item"
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encoded}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsOpen(false)}
                    >
                        Open in Gmail
                    </a>
                    <a
                        role="menuitem"
                        className="mail-link__item"
                        href={`https://outlook.live.com/mail/0/deeplink/compose?to=${encoded}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsOpen(false)}
                    >
                        Open in Outlook
                    </a>
                    <a
                        role="menuitem"
                        className="mail-link__item"
                        href={`mailto:${email}`}
                        onClick={() => setIsOpen(false)}
                    >
                        Default mail app
                    </a>
                    <button type="button" role="menuitem" className="mail-link__item" onClick={handleCopy}>
                        {isCopied ? "Copied" : "Copy email address"}
                    </button>
                </div>
            )}
        </div>
    );
}

MailLink.propTypes = {
    href: PropTypes.string.isRequired,
    className: PropTypes.string.isRequired,
    children: PropTypes.node.isRequired,
};

export default MailLink;