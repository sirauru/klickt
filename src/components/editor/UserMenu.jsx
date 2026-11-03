import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import "./UserMenu.css";

/*
 * DOCU: Pick the best name to show for a Supabase user
 * Uses the full name, then first and last name, then the email prefix.
 * @param {Object} user - Supabase user object
 * @returns {string} - Display name
 *
 */
const getDisplayName = (user) => {
    const meta = user.user_metadata || {};
    const fullName =
        meta.full_name || meta.name || [meta.first_name, meta.last_name].filter(Boolean).join(" ");

    return fullName || user.email.split("@")[0];
};

function UserMenu({ pageHref, isPublished, onUnpublish, onDeleteAccount }) {
    const router = useRouter();
    const menuRef = useRef(null);
    const [user, setUser] = useState(null);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const supabase = createClient();

        supabase.auth.getUser().then(({ data }) => {
            setUser(data.user);
        });
    }, []);

    useEffect(() => {
        const handlePointerDown = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleSignOut = async () => {
        const supabase = createClient();

        await supabase.auth.signOut();
        router.push("/login");
        router.refresh();
    };

    if (!user) {
        return null;
    }

    return (
        <div className="user-menu" ref={menuRef}>
            <button
                type="button"
                className="user-menu__trigger"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((current) => !current)}
            >
                <span className="user-menu__avatar">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                </span>
                <span className="user-menu__name">{getDisplayName(user)}</span>
                <svg
                    className={`user-menu__chevron ${isOpen ? "user-menu__chevron--open" : ""}`}
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>

            {isOpen && (
                <div className="user-menu__panel" role="menu">
                    <p className="user-menu__email">{user.email}</p>

                    {pageHref ? (
                        <a
                            href={pageHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="user-menu__item"
                            role="menuitem"
                            onClick={() => setIsOpen(false)}
                        >
                            My Page
                        </a>
                    ) : (
                        <span className="user-menu__item user-menu__item--disabled" role="menuitem" aria-disabled="true">
                            My Page
                            <span className="user-menu__hint">Publish to open it</span>
                        </span>
                    )}

                    {isPublished && (
                        <button
                            type="button"
                            className="user-menu__item"
                            role="menuitem"
                            onClick={() => {
                                setIsOpen(false);
                                onUnpublish();
                            }}
                        >
                            Unpublish page
                        </button>
                    )}

                    <button type="button" className="user-menu__item" role="menuitem" onClick={handleSignOut}>
                        Log out
                    </button>

                    <button
                        type="button"
                        className="user-menu__item user-menu__item--danger"
                        role="menuitem"
                        onClick={() => {
                            setIsOpen(false);
                            onDeleteAccount();
                        }}
                    >
                        Delete account
                    </button>
                </div>
            )}
        </div>
    );
}

export default UserMenu;