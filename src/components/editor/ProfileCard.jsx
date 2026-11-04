import { useState } from "react";
import AvatarPicker from "./AvatarPicker";
import { toContactUrl } from "@/lib/safeUrl";
import "./ProfileCard.css";

function ProfileCard({
    displayName,
    bio,
    status,
    location,
    avatarPath,
    onNameChange,
    onBioChange,
    onStatusChange,
    onLocationChange,
    onAvatarChange,
    contact,
    onContactChange,
}) {
    const [avatarError, setAvatarError] = useState("");
    const contactError =
        contact.trim() !== "" && !toContactUrl(contact) ? "Enter a valid email or link, like you@mail.com or yourwebsite.com." : "";

    return (
        <section>
            <div className="sidebar__heading">
                <h3 className="sidebar__label">Profile</h3>
                <span className="profile-card__badge">Auto-save</span>
            </div>

            <div className="profile-card">
                <div className="profile-card__row">
                    <AvatarPicker
                        displayName={displayName}
                        avatarPath={avatarPath}
                        onChange={onAvatarChange}
                        onError={setAvatarError}
                    />

                    <div className="profile-card__field profile-card__field--grow">
                        <label className="profile-card__label" htmlFor="display-name">
                            Display name
                        </label>
                        <input
                            id="display-name"
                            type="text"
                            className="profile-card__input profile-card__input--name"
                            value={displayName}
                            onChange={(event) => onNameChange(event.target.value)}
                        />
                    </div>
                </div>

                {avatarError && (
                    <p className="profile-card__error" role="alert">
                        {avatarError}
                    </p>
                )}

                <div className="profile-card__field">
                    <label className="profile-card__label" htmlFor="bio">
                        Bio
                    </label>
                    <textarea
                        id="bio"
                        rows={3}
                        maxLength={120}
                        className="profile-card__input profile-card__input--bio"
                        value={bio}
                        onChange={(event) => onBioChange(event.target.value)}
                    />
                    <div className="profile-card__meta">
                        <span>{bio.length}/120</span>
                        <span className="profile-card__saved">Auto-saved</span>
                    </div>
                </div>

                <div className="profile-card__field">
                    <label className="profile-card__label" htmlFor="contact">
                        Get in touch link
                    </label>
                    <input
                        id="contact"
                        type="text"
                        maxLength={200}
                        placeholder="Email or booking link"
                        className={`profile-card__input profile-card__input--small ${contactError ? "profile-card__input--error" : ""}`}
                        aria-invalid={Boolean(contactError)}
                        aria-describedby={contactError ? "contact-error" : undefined}
                        value={contact}
                        onChange={(event) => onContactChange(event.target.value)}
                    />
                    {contactError ? (
                        <p id="contact-error" className="profile-card__error profile-card__error--field" role="alert">
                            {contactError}
                        </p>
                    ) : (
                        <p className="profile-card__hint">
                            Shows a &quot;Get in touch&quot; button. Leave empty to hide it.
                        </p>
                    )}
                </div>

                <div className="profile-card__split">
                    <div className="profile-card__field">
                        <label className="profile-card__label" htmlFor="status">
                            Status
                        </label>
                        <input
                            id="status"
                            type="text"
                            maxLength={40}
                            placeholder="Open to work"
                            className="profile-card__input profile-card__input--small"
                            value={status}
                            onChange={(event) => onStatusChange(event.target.value)}
                        />
                    </div>

                    <div className="profile-card__field">
                        <label className="profile-card__label" htmlFor="location">
                            Location
                        </label>
                        <input
                            id="location"
                            type="text"
                            maxLength={60}
                            placeholder="Philippines · GMT+8"
                            className="profile-card__input profile-card__input--small"
                            value={location}
                            onChange={(event) => onLocationChange(event.target.value)}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ProfileCard;