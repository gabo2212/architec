"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TopographicLines } from "@/components/ui/topographic-lines";
import { useSession } from "@/lib/session";
import { DESK_LINE } from "@/lib/lore";

const NAV = [
  { href: "/desk", label: "Desk" },
  { href: "/requests/new", label: "New ticket" },
  { href: "/crew", label: "Dossiers" },
  { href: "/archive", label: "Files" },
  { href: "/black-box", label: "Black box" },
];

export function CrtShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { actor, setActor, presets } = useSession();

  return (
    <div className="crt-shell text-[var(--paper)]">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        <TopographicLines
          interactive={false}
          levels={7}
          speed={0.6}
          lineColor="rgba(255,255,255,0.35)"
          className="bg-transparent text-white/35 dark:bg-transparent"
          style={{ backgroundColor: "transparent" }}
        />
      </div>
      <div className="scanlines pointer-events-none fixed inset-0 z-40" aria-hidden />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="relative z-10 border-b border-white/15 bg-black">
        <div className="mx-auto flex w-full max-w-[1800px] flex-wrap items-end justify-between gap-6 px-6 py-6 lg:px-10">
          <div>
            <p className="kicker">Final audio log · FLT 14A</p>
            <p className="tape-title text-5xl sm:text-6xl lg:text-7xl">
              The 2011 Jupiter incident
            </p>
            <p className="mt-3 max-w-4xl text-lg text-white/75">
              Pacific recovery, April 2016. The recorder is open. The crew is not.
            </p>
          </div>
          <nav className="flex flex-wrap gap-3" aria-label="Primary">
            {NAV.map((item) => {
              const current = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`inline-flex min-h-14 items-center border px-4 font-[family-name:var(--font-display)] text-lg tracking-wide uppercase ${
                    current
                      ? "border-[#ff1a1a] bg-[#ff1a1a] text-black"
                      : "border-white/40 text-white hover:border-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        {pathname !== "/desk" && (
          <div className="mx-auto flex w-full max-w-[1800px] flex-wrap items-center gap-4 px-6 pb-6 lg:px-10">
            <label className="text-lg text-white/70" htmlFor="actor">
              Terminal
            </label>
            <select
              id="actor"
              className="field max-w-xl"
              value={actor.id}
              onChange={(event) => {
                const next = presets.find((preset) => preset.id === event.target.value);
                if (next) setActor(next);
              }}
            >
              {presets.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.displayName}
                </option>
              ))}
            </select>
          </div>
        )}
        <p className="border-t border-[#ff1a1a] bg-black px-6 py-3 text-center font-[family-name:var(--font-display)] text-lg tracking-wide text-[#ff1a1a] uppercase lg:px-10">
          {DESK_LINE}
        </p>
      </header>
      <main
        id="content"
        className="relative z-10 mx-auto w-full max-w-[1800px] px-6 py-8 lg:px-10"
      >
        {children}
      </main>
    </div>
  );
}
