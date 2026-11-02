import PropTypes from "prop-types";
import PreviewHero from "@/components/editor/PreviewHero";
import PreviewBlocks from "@/components/editor/PreviewBlocks";
import { SHOWCASE_PROFILES } from "@/data/landingData";
import { THEMES } from "@/data/siteData";
import { TEMPLATES } from "@/data/templates";
import { getShowcaseBlocks } from "@/lib/getShowcaseBlocks";
import { getThemeStyle } from "@/lib/themeStyle";
import "@/components/editor/ThemeScope.css";
import "./ShowcasePage.css";

/*
 * DOCU: Draw a template as a finished page, using the same components as the editor preview
 * Fixed 390px wide like the mobile preview. Parents scale or crop it.
 * Links are plain content here, so nothing in it is clickable.
 * @param {string} templateId - Id from TEMPLATES
 *
 */
function ShowcasePage({ templateId }) {
    const template = TEMPLATES.find((item) => item.id === templateId);
    const profile = SHOWCASE_PROFILES[templateId];

    if (!template || !profile) {
        return null;
    }

    const theme = THEMES[template.themeKey] || THEMES.minimal;

    return (
        <div className="showcase theme-scope" data-theme={template.themeKey} style={getThemeStyle(theme)}>
            <PreviewHero
                displayName={profile.displayName}
                bio={profile.bio}
                status={profile.status}
                location={profile.location}
                avatarPath=""
            />

            <div className="showcase__body">
                <PreviewBlocks blocks={getShowcaseBlocks(template)} />
            </div>
        </div>
    );
}

ShowcasePage.propTypes = {
    templateId: PropTypes.string.isRequired,
};

export default ShowcasePage;