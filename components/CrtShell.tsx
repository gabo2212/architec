"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
      <div className="scanlines pointer-events-none fixed inset-0 z-40" aria-hidden />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="border-b border-white/15 bg-black">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 py-4">
          <div>
            <p className="kicker">Final audio log · FLT 14A</p>
            <p className="tape-title text-4xl sm:text-5xl">The 2011 Jupiter incident</p>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Pacific recovery, April 2016. The recorder is open. The crew is not.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2" aria-label="Primary">
            {NAV.map((item) => {
              const current = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center border px-3 font-[family-name:var(--font-display)] text-sm tracking-wide uppercase ${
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
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 pb-4">
            <label className="text-sm text-white/70" htmlFor="actor">
              Terminal
            </label>
            <select
              id="actor"
              className="field max-w-md"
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
        <p className="border-t border-[#ff1a1a] bg-black px-4 py-2 text-center font-[family-name:var(--font-display)] text-sm tracking-wide text-[#ff1a1a] uppercase">
          {DESK_LINE}
        </p>
      </header>
      <main id="content" className="mx-auto max-w-6xl px-4 py-6">
        {children}
      </main>
    </div>
  );
}
