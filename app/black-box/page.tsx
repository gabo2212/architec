import { CrtShell } from "@/components/CrtShell";
import { TapePlayer } from "@/components/TapePlayer";
import { RECORDER_LINES } from "@/lib/lore";

export default function BlackBoxPage() {
  return (
    <CrtShell>
      <header className="mb-6">
        <p className="kicker">FLT 14A</p>
        <h1 className="tape-title mt-2 text-6xl sm:text-7xl">THE RECORDER</h1>
        <p className="mt-4 max-w-5xl text-xl text-white/75">
          Two recordings, not one. The evacuation reel is 27 August. The distress
          fragment is 29 August, at 07:30. The lines below are what this desk can still
          read. A line’s presence here does not mean it is audible on both edits. The
          player is a reconstruction. It is not an untouched original.
        </p>
      </header>
      <TapePlayer />
      <section className="panel mt-6">
        <h2 className="kicker">Lines on the tape</h2>
        <ol className="mt-4 space-y-4">
          {RECORDER_LINES.map((entry, index) => (
            <li key={entry.line} className="border-l-2 border-[#ff1a1a] pl-4">
              <p className="font-[family-name:var(--font-crt)] text-sm tracking-[0.2em] text-[#ff1a1a]">
                LOG {String(index + 1).padStart(2, "0")}
              </p>
              <p className="tape-title text-4xl sm:text-5xl">“{entry.line}”</p>
              <p className="mt-2 text-lg text-white/75">
                {entry.who} · {entry.source}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </CrtShell>
  );
}
