import { CrtShell } from "@/components/CrtShell";
import { KIES_FORMS, MISSION_TIMELINE, RECOVERED_FILES } from "@/lib/lore";

export default function ArchivePage() {
  return (
    <CrtShell>
      <header className="mb-6 max-w-3xl">
        <h1 className="tape-title mt-2 text-5xl">Recovered files</h1>
        <p className="mt-2">
          Odyssey 9 launched on 2 February 2011, turned toward Europa, and was boarded
          on 27 August. The recorder came out of the Pacific in April 2016. Some plates
          in the same crate contradict the casualty roll. They stay in the drawer. They
          do not replace it.
        </p>
      </header>

      <section className="panel mb-4">
        <h2 className="kicker">Record</h2>
        <ol className="mt-3 space-y-3">
          {MISSION_TIMELINE.map((event) => (
            <li
              key={event.when}
              className="grid gap-1 sm:grid-cols-[8rem_minmax(0,1fr)]"
            >
              <span className="font-[family-name:var(--font-crt)] text-[var(--amber)]">
                {event.when}
              </span>
              <span>{event.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel mb-4 overflow-x-auto">
        <h2 className="kicker">In the crate</h2>
        <table className="mt-3 w-full min-w-[720px] border-collapse text-left text-sm">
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
                  <span className="mt-1 block text-xs text-[var(--muted)]">
                    {file.where}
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

      <section className="panel">
        <h2 className="kicker">What boarded the ship</h2>
        <ul className="mt-3 space-y-2">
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
