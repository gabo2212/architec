"use client";

const TAPES = [
  {
    src: "/tapes/final-audio-log.mp4",
    title: "FINAL AUDIO LOG",
    meta: "FLT 14A · 14 sec",
    caption: "HELP! THE KEYS ARE CHASING",
  },
  {
    src: "/tapes/casualty-roll.mp4",
    title: "CASUALTY ROLL",
    meta: "FLT 14A · full tape",
    caption: "RELOADING!",
  },
];

export function TapePlayer() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {TAPES.map((tape) => (
        <figure key={tape.src} className="border border-white/15 bg-black">
          <video
            src={tape.src}
            controls
            playsInline
            preload="metadata"
            className="aspect-[9/16] max-h-[70vh] w-full bg-black object-contain"
          />
          <figcaption className="border-t border-white/15 px-3 py-3">
            <p className="font-[family-name:var(--font-crt)] text-xs tracking-[0.28em] text-[#ff1a1a]">
              {tape.meta}
            </p>
            <p className="tape-title mt-1 text-3xl">{tape.title}</p>
            <p className="mt-1 text-2xl font-black tracking-tight text-white">
              {tape.caption}
            </p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
