"use client";

import { useState } from "react";
import PropTypes from "prop-types";
import ActionTarget from "./ActionTarget";
import Icon from "@/components/ui/Icon";
import { toSafeUrl } from "@/lib/safeUrl";
import { getYouTubeId } from "@/lib/youtube";
import "./PreviewVideo.css";

function PreviewVideo({ title, details, url, isLive = false, onNotify }) {
    const [playingId, setPlayingId] = useState("");
    const videoId = getYouTubeId(url);
    const isPlaying = Boolean(videoId) && playingId === videoId;
    const heading = title || "Untitled video";

    const cardContent = (
        <>
            <span className="video-card__bg">
                {videoId ? (
                    <img
                        className="video-card__thumb"
                        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                        alt=""
                        loading="lazy"
                    />
                ) : (
                    <>
                        <span className="video-card__bg-top"></span>
                        <span className="video-card__bg-bottom"></span>
                    </>
                )}
            </span>

            <span className="video-card__play"><Icon name="play" size={18} /></span>

            <span className="video-card__caption">
                <span className="video-card__title">{heading}</span>
                {details && <span className="video-card__meta">{details}</span>}
            </span>
        </>
    );

    let card;

    if (isPlaying) {
        card = (
            <div className="video-card video-card--playing">
                <iframe
                    className="video-card__frame"
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
                    title={heading}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
            </div>
        );
    } else if (videoId) {
        card = (
            <button
                type="button"
                className="video-card"
                aria-label={`Play ${heading}`}
                onClick={() => setPlayingId(videoId)}
            >
                {cardContent}
            </button>
        );
    } else {
        card = (
            <ActionTarget
                className="video-card"
                href={isLive ? toSafeUrl(url) : ""}
                isLive={isLive}
                onClick={() => onNotify && onNotify("Add a YouTube link to play the video")}
            >
                {cardContent}
            </ActionTarget>
        );
    }

    return (
        <section>
            <h2 className="video__label">Featured Video</h2>
            {card}
        </section>
    );
}

PreviewVideo.propTypes = {
    title: PropTypes.string.isRequired,
    details: PropTypes.string,
    url: PropTypes.string,
    isLive: PropTypes.bool,
    onNotify: PropTypes.func,
};

export default PreviewVideo;