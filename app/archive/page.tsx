import { CrtShell } from "@/components/CrtShell";
import {
  FLIGHT_MANIFEST,
  KIES_FORMS,
  MISSION_TIMELINE,
  OTHER_LEDGERS,
  RECOVERED_FILES,
} from "@/lib/lore";

export default function ArchivePage() {
  return (
    <CrtShell>
      <header className="mb-8">
        <p className="kicker">JI-2011 · FLT 14A · Open</p>
        <h1 className="tape-title mt-2 text-6xl lg:text-7xl">Recovered files</h1>
        <p className="mt-4 text-xl">
          Pacific recovery, April 2016. The recorder has been recovered. The crew has
          not been accounted for.
        </p>
        <p className="mt-4 text-xl">
          Odyssey 9 was lost in the Jovian system on 29 August 2011. Five names stand on
          the composite manifest. Case Baker is the only one carried on the survivor
          roll. His departure in a pod is reported. Where he went after the track died
          is not in this drawer.
        </p>
        <p className="mt-4 text-xl">
          The 27 August evacuation reel and the 29 August distress fragment are two
          recordings. Clerk Reeves has kept the papers that disagree with the roll.
          Their presence does not amend it.
        </p>
      </header>

      <section className="panel mb-4">
        <h2 className="kicker">Flight manifest</h2>
        <p className="mt-4 text-lg text-[var(--muted)]">
          Roles on this register are the ones the desk is using. Nicholas Stewart is
          ground. He is not a sixth name on the casualty roll.
        </p>
        <ul className="mt-4 space-y-3 text-lg">
          {FLIGHT_MANIFEST.map((person) => (
            <li key={person.id}>
              <span className="text-[var(--amber)]">
                {person.id} {person.name}.{" "}
              </span>
              {person.role}. {person.status}
            </li>
          ))}
        </ul>
      </section>

      <section className="panel mb-4">
        <h2 className="kicker">Record</h2>
        <p className="mt-4 text-lg text-[var(--muted)]">
          The working voyage only. Dates from a wreck on Europa, a different ship, or a
          later proposal are in the crate, not on this list.
        </p>
        <ol className="mt-3 space-y-3">
          {MISSION_TIMELINE.map((event) => (
            <li
              key={event.id}
              className="grid gap-2 text-lg sm:grid-cols-[16rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)]"
            >
              <span className="font-[family-name:var(--font-crt)] text-[var(--amber)]">
                {event.when}
                <span className="mt-1 block text-sm tracking-[0.12em] uppercase">
                  {event.standing}
                </span>
              </span>
              <span>{event.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel mb-4 overflow-x-auto">
        <h2 className="kicker">In the crate</h2>
        <p className="mt-4 text-lg text-[var(--muted)]">
          Contradictory documents are not discarded. Each stays with the account it came
          from. The working register changes only when the source of the change has been
          established.
        </p>
        <table className="mt-4 w-full min-w-[920px] border-collapse text-left text-lg">
          <caption className="sr-only">Recovered Odyssey 9 files</caption>
          <thead>
            <tr className="text-[var(--amber)]">
              <th className="border-b border-[var(--line)] py-2 pr-3 font-normal">
                File
              </th>
              <th className="border-b border-[var(--line)] py-2 pr-3 font-normal">
                When
              </th>
              <th className="border-b border-[var(--line)] py-2 pr-3 font-normal">
                Who
              </th>
              <th className="border-b border-[var(--line)] py-2 font-normal">
                Contents
              </th>
            </tr>
          </thead>
          <tbody>
            {RECOVERED_FILES.map((file) => (
              <tr key={file.id} className="align-top">
                <th className="border-b border-[var(--line)] py-3 pr-3 font-normal text-[var(--paper)]">
                  {file.title}
                  <span className="mt-1 block font-[family-name:var(--font-crt)] text-sm tracking-[0.12em] text-[var(--amber)] uppercase">
                    {file.standing}
                  </span>
                  <span className="mt-1 block text-base text-[var(--muted)]">
                    {file.id} · {file.where}
                  </span>
                </th>
                <td className="border-b border-[var(--line)] py-3 pr-3">{file.when}</td>
                <td className="border-b border-[var(--line)] py-3 pr-3">{file.crew}</td>
                <td className="border-b border-[var(--line)] py-3">{file.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel mb-4">
        <h2 className="kicker">Other ledgers</h2>
        <p className="mt-4 text-lg text-[var(--muted)]">
          Not the voyage of Odyssey 9. Reeves kept them because the same words recur.
          They do not amend FLT 14A.
        </p>
        <ol className="mt-3 space-y-3">
          {OTHER_LEDGERS.map((event) => (
            <li
              key={event.id}
              className="grid gap-2 text-lg sm:grid-cols-[16rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)]"
            >
              <span className="font-[family-name:var(--font-crt)] text-[var(--amber)]">
                {event.when}
                <span className="mt-1 block text-sm tracking-[0.12em] uppercase">
                  {event.id}
                </span>
              </span>
              <span>{event.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel">
        <h2 className="kicker">What boarded the ship</h2>
        <ul className="mt-4 space-y-3 text-lg">
          {KIES_FORMS.map((form) => (
            <li key={form.name}>
              <span className="text-[var(--amber)]">{form.name}. </span>
              {form.look}
            </li>
          ))}
        </ul>
      </section>
    </CrtShell>
  );
}
