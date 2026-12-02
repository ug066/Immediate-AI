"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const setRate = () => {
      v.playbackRate = 0.6;
    };
    setRate();
    v.addEventListener("loadedmetadata", setRate);
    v.addEventListener("ratechange", setRate);
    return () => {
      v.removeEventListener("loadedmetadata", setRate);
      v.removeEventListener("ratechange", setRate);
    };
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src="https://videos.pexels.com/video-files/7578623/7578623-hd_2048_1080_25fps.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      {/* black layer over the video */}
      <div className="absolute inset-0 bg-black/60" />
      {/* extra depth for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/70" />
    </div>
  );
}
