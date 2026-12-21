"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { labels, type Locale } from "@/app/lib/site-data";

const poster = "/images/hero/villa-pool-poster.webp";

export function HeroMedia({ lang }: { lang: Locale }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncPreference() {
      const shouldPlay = !preference.matches;
      setMotionEnabled(shouldPlay);
      if (!shouldPlay) {
        videoRef.current?.pause();
        setIsPlaying(false);
      }
    }

    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!motionEnabled || videoFailed || !video) return;

    let active = true;
    void video.play().catch(() => {
      if (active) setVideoFailed(true);
    });
    return () => {
      active = false;
      video.pause();
    };
  }, [motionEnabled, videoFailed]);

  return (
    <div
      className={`hero-media${isPlaying ? " hero-media-playing" : ""}`}
      data-playback={isPlaying ? "playing" : "poster"}
    >
      <Image
        src={poster}
        alt=""
        fill
        priority
        sizes="100vw"
        className="hero-poster"
      />
      {motionEnabled && !videoFailed && (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          loop
          preload="none"
          poster={poster}
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setIsPlaying(true)}
          onError={() => setVideoFailed(true)}
        >
          <source src="/videos/villa-pool-cinematic.mp4" type="video/mp4" />
        </video>
      )}
      <span className="reference-tag">{labels[lang].reference}</span>
    </div>
  );
}
