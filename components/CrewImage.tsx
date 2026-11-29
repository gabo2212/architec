"use client";

import Image from "next/image";
import { useState } from "react";

const REMOTE_FALLBACK: Record<string, string> = {
  "/crew/ishowspeed.jpg": "https://unavatar.io/youtube/IShowSpeed",
  "/crew/caseoh.jpg": "https://unavatar.io/twitch/caseoh_",
  "/crew/kreekcraft.jpg": "https://unavatar.io/youtube/KreekCraft",
  "/crew/joebartolozzi.jpg": "https://unavatar.io/twitch/joebartolozzi",
  "/crew/oalgo.jpg": "https://unavatar.io/reddit/meximutt",
  "/crew/forrest.jpg": "https://unavatar.io/robohash/forest-odyssey9",
};

type Props = {
  src: string;
  alt: string;
  className?: string;
};

export function CrewImage({ src, alt, className }: Props) {
  const [localFailed, setLocalFailed] = useState(false);
  const resolved = localFailed && REMOTE_FALLBACK[src] ? REMOTE_FALLBACK[src] : src;

  return (
    <Image
      src={resolved}
      alt={alt}
      width={120}
      height={120}
      unoptimized
      className={className}
      onError={() => {
        if (!localFailed) setLocalFailed(true);
      }}
    />
  );
}
