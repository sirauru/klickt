import Icon from "@/components/ui/Icon";
import { getImageUrl } from "@/lib/imageUrl";
import { getInitials } from "@/lib/getInitials";
import "./PreviewHero.css";

function PreviewHero({ displayName, bio, status, location, avatarPath }) {
    const avatarUrl = getImageUrl(avatarPath);

    return (
        <header className="preview-hero">
            <div className="preview-hero__inner">
                <div className="preview-hero__avatar-wrap">
                    <div className="preview-hero__avatar">
                        {avatarUrl ? (
                            <img className="preview-hero__avatar-image" src={avatarUrl} alt="" />
                        ) : (
                            getInitials(displayName)
                        )}
                    </div>
                    <span className="preview-hero__badge">
                        <Icon name="check" size={12} strokeWidth={3} />
                    </span>
                </div>

                <div>
                    <h1 className="preview-hero__name">{displayName || "Your name"}</h1>
                    {bio && <p className="preview-hero__bio">{bio}</p>}
                </div>

                {(status || location) && (
                    <div className="preview-hero__pills">
                        {status && <span className="preview-hero__pill preview-hero__pill--status">{status}</span>}
                        {location && <span className="preview-hero__pill preview-hero__pill--place">{location}</span>}
                    </div>
                )}
            </div>
        </header>
    );
}

export default PreviewHero;