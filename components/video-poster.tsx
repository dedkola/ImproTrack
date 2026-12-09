"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type VideoPosterProps = {
  videoId: string;
  title: string;
  playLabel: string;
  posterSrc: string;
};

/** Shows a static poster and only loads the YouTube player after a click. */
export function VideoPoster({ videoId, title, playLabel, posterSrc }: VideoPosterProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // The poster button disappears on click; keep keyboard focus on the player.
    if (isPlaying) iframeRef.current?.focus();
  }, [isPlaying]);

  const frameClass =
    "relative aspect-video w-full overflow-hidden rounded-[20px] border border-(--pub-band-border) bg-[#111c33]";

  if (isPlaying) {
    return (
      <div className={frameClass}>
        <iframe
          ref={iframeRef}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-label={playLabel}
      onClick={() => setIsPlaying(true)}
      className={`${frameClass} group cursor-pointer`}
    >
      <Image
        src={posterSrc}
        alt=""
        fill
        sizes="(min-width: 1024px) 640px, 100vw"
        className="object-cover object-left-top opacity-45"
      />
      <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-(--pub-accent) shadow-[0_12px_40px_rgba(109,40,217,0.5)] transition-transform group-hover:scale-105 sm:h-20 sm:w-20">
        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5.5v13l11-6.5z" fill="#ffffff" />
        </svg>
      </span>
    </button>
  );
}
