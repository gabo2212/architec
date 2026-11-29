import Image from "next/image";
import { CrtShell } from "@/components/CrtShell";
import { DOSSIERS } from "@/lib/lore";

function stampFor(id: string) {
  if (id === "caseoh") return "Survived";
  if (id === "joe" || id === "algo") return "Missing";
  return "Deceased";
}

export default function CrewPage() {
  return (
    <CrtShell>
      <header className="mb-6 max-w-3xl">
        <h1 className="tape-title text-5xl">Casualty roll</h1>
        <p className="mt-2">
          Five people left on Odyssey 9. Watkins commanded. Waldron kept the science
          log. Bartolozzi ran the ship. Algo was the payload the Keys already wanted.
          Baker is the only one the casualty roll sends home.
        </p>
      </header>
      <div className="grid gap-4">
        {DOSSIERS.map((person) => (
          <article
            key={person.id}
            className="panel grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]"
          >
            <div>
              <Image
                src={person.image}
                alt={`${person.name}, ${person.rank} of Odyssey 9`}
                width={144}
                height={180}
                className={`h-44 w-36 object-cover object-top grayscale ${
                  person.id === "caseoh" ? "ring-2 ring-[#ff1a1a]" : ""
                }`}
                style={{ width: "9rem", height: "11rem" }}
              />
              <p
                className={`stamp mt-2 ${
                  person.id === "caseoh" ? "text-[#ff1a1a]" : "text-white"
                }`}
              >
                {stampFor(person.id)}
              </p>
            </div>
            <div>
              <p className="kicker">{person.status}</p>
              <h2 className="tape-title mt-1 text-4xl">{person.callsign}</h2>
              <p>{person.name}</p>
              <p className="text-sm text-[var(--muted)]">
                {person.rank} · {person.duty}
              </p>
              <p className="mt-3">{person.record}</p>
              <p className="mt-3 border-l-2 border-[#ff1a1a] pl-3 text-sm">
                “{person.lastTransmission}”
              </p>
              <ul className="mt-3 space-y-1 text-sm text-[var(--muted)]">
                {person.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <section className="panel mt-4 grid gap-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
        <Image
          src="/crew/key-hostile.png"
          alt="Brass key with a face, recovered image of a Kies"
          width={160}
          height={160}
          className="h-40 w-40 object-contain"
          style={{ width: "10rem", height: "10rem" }}
        />
        <div>
          <h2 className="kicker">The Keys</h2>
          <p className="mt-2">
            They had Algo’s name before the launch. On 27 August they came through the
            vents in a swarm, red, chanting. The wreck party later describes them one at
            a time, as living brass. Keys, keis, and kies are the same hostile. Waldron
            spelled it K-I-E-S so the next log would not split the file.
          </p>
        </div>
      </section>
    </CrtShell>
  );
}
