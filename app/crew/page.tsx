import Image from "next/image";
import { CrtShell } from "@/components/CrtShell";
import { DOSSIERS } from "@/lib/lore";

function stampFor(id: string) {
  if (id === "caseoh") return "Survived";
  if (id === "joe" || id === "algo") return "Missing";
  return "Presumed";
}

export default function CrewPage() {
  return (
    <CrtShell>
      <header className="mb-8">
        <h1 className="tape-title text-6xl lg:text-7xl">Casualty roll</h1>
        <p className="mt-4 max-w-5xl text-xl">
          Five people are on the Odyssey 9 portrait. Watkins commanded. Waldron kept the
          science log. Bartolozzi ran the ship. Algo is the mission specialist. Baker is
          the only name the survivor roll carries forward. His return is blank.
        </p>
      </header>
      <div className="grid gap-5">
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
              <h2 className="tape-title mt-2 text-5xl">{person.callsign}</h2>
              <p>{person.name}</p>
              <p className="text-lg text-[var(--muted)]">
                {person.rank} · {person.duty}
              </p>
              <p className="mt-3">{person.record}</p>
              <p className="mt-4 border-l-2 border-[#ff1a1a] pl-4 text-lg">
                “{person.lastTransmission}”
              </p>
              <ul className="mt-4 space-y-2 text-lg text-[var(--muted)]">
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
            Keys, Keis, and Kies are one name on this register. A change of spelling is
            not a second creature. The evacuation reel reports them inside the ship.
            Some plates draw a red swarm. Others draw living brass. The tape does not
            choose. The Europa wreck plates are a different account of the ship, and
            they do not amend this roll. An unsigned note guesses their age and a
            homeworld. That note is not a finding.
          </p>
        </div>
      </section>
    </CrtShell>
  );
}
