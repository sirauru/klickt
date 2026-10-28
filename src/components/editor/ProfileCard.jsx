import PropTypes from "prop-types";
import "./ProfileCard.css";

function ProfileCard({ displayName, bio, onNameChange, onBioChange }) {
    return (
        <section>
            <div className="sidebar__heading">
                <h3 className="sidebar__label">Profile</h3>
                <span className="profile-card__badge">Auto-save</span>
            </div>

            <div className="profile-card">
                <div className="profile-card__row">
                    <div className="profile-card__avatar-wrap">
                        <div className="profile-card__avatar">JC</div>
                        <span className="profile-card__edit">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z" />
                            </svg>
                        </span>
                    </div>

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

                <div className="profile-card__field">
                    <label className="profile-card__label" htmlFor="bio">
                        Bio
                    </label>
                    <textarea
                        id="bio"
                        rows={3}
                        className="profile-card__input profile-card__input--bio"
                        value={bio}
                        onChange={(event) => onBioChange(event.target.value)}
                    />
                    <div className="profile-card__meta">
                        <span>{bio.length}/120</span>
                        <span className="profile-card__saved">Saved locally</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

ProfileCard.propTypes = {
    displayName: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    onNameChange: PropTypes.func.isRequired,
    onBioChange: PropTypes.func.isRequired,
};

export default ProfileCard;