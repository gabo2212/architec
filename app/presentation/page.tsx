"use client";

import { useCallback, useEffect, useState } from "react";

const SLIDES = 10;

export default function PresentationPage() {
  const [index, setIndex] = useState(0);

  const go = useCallback((next: number) => {
    setIndex(Math.min(SLIDES - 1, Math.max(0, next)));
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " " || event.key === "PageDown") {
        event.preventDefault();
        go(index + 1);
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        go(index - 1);
      }
      if (event.key === "Home") go(0);
      if (event.key === "End") go(SLIDES - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  return (
    <div className="flex h-screen w-screen flex-col bg-black text-white">
      <div className="min-h-0 flex-1 overflow-hidden px-10 py-8 md:px-16 md:py-10">
        {index === 0 && <Title />}
        {index === 1 && <Lore />}
        {index === 2 && <Product />}
        {index === 3 && <Stack />}
        {index === 4 && <Layers />}
        {index === 5 && <Path />}
        {index === 6 && <States />}
        {index === 7 && <People />}
        {index === 8 && <Safety />}
        {index === 9 && <Demo />}
      </div>
      <footer className="flex items-center justify-between gap-4 border-t border-white/15 px-8 py-3">
        <p className="font-[family-name:var(--font-crt)] text-sm tracking-[0.2em] text-[#ff1a1a]">
          {String(index + 1).padStart(2, "0")} / {String(SLIDES).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn" onClick={() => go(index - 1)} disabled={index === 0}>
            Back
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => go(index + 1)}
            disabled={index === SLIDES - 1}
          >
            Next
          </button>
        </div>
        <p className="hidden text-sm text-white/50 sm:block">Arrows or space</p>
      </footer>
    </div>
  );
}

function Title() {
  return (
    <Slide
      kicker="TP Architecture et gouvernance"
      title="A service desk wearing a lost mission"
      say="Start here. The screen tells a space story. The software underneath is a normal request portal, built so the rules live in one place and the website cannot cheat them."
    >
      <p className="max-w-4xl text-2xl leading-snug text-white/80 md:text-3xl">
        Odyssey 9 left for Jupiter in 2011. The recorder came out of the Pacific in
        2016. This app is the desk that files what the crew asked for, and refuses
        anything the rules do not allow.
      </p>
    </Slide>
  );
}

function Lore() {
  return (
    <Slide
      kicker="The story, in one pass"
      title="Five people. One ship. The Keys."
      say="Give them the story before the code. One working record. Other papers exist and disagree. The desk does not mix them."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card title="The working record">
          Early 2011: Odyssey 9 leaves. Around July the ship turns toward Europa.
          On 24 August, Waldron writes that the things under the ice move together.
          27 August: evacuation. “They’re in the vents.” 28 August: a blank page.
          29 August, 07:30: a distress call. Baker is reported into a pod. The ship
          is reported lost toward Jupiter. On 9 September the pod drops off the
          track. In April 2016 a fishing boat pulls the recorder out of the Pacific.
        </Card>
        <Card title="Who is on the portrait">
          Darren Watkins Jr. commanded. Forrest Waldron kept the science log. Joe
          Bartolozzi ran the ship. Mateo O. Algo was the mission specialist the Keys
          already knew. Case Baker is the only name the survivor roll carries
          forward. His arrival home is blank. Nicholas Stewart stays on the ground.
          He is not a passenger.
        </Card>
        <Card title="The Keys">
          Keys, Keis, and Kies are one hostile, three spellings. They board through
          the vents. The desk does not treat age, homeworld, or a single drawing as
          a finding.
        </Card>
        <Card title="Papers that disagree">
          A wreck survey, Project Phaethon, manifest SC-84, a cabin copy, and a
          fragment dated 2167 stay in the crate. Each one is labeled as another
          account. They do not overwrite the roll.
        </Card>
      </div>
    </Slide>
  );
}

function Product() {
  return (
    <Slide
      kicker="What the course actually asked for"
      title="A module that creates, assigns, and closes requests"
      say="Say this clearly. The Jupiter story is the subject of the tickets. It is not a business rule. The rules are about requests."
    >
      <ol className="grid gap-3 text-xl md:grid-cols-2 md:text-2xl">
        {[
          "Create a request",
          "Open one by its id",
          "List them, with a filter",
          "Assign one to an agent",
          "Move it through the allowed states",
          "Add an internal note",
          "Refuse a person who is not allowed",
          "Say so, clearly, if the store is down",
        ].map((item, i) => (
          <li key={item} className="border border-white/15 bg-white/[0.03] px-4 py-3">
            <span className="mr-3 text-[#ff1a1a]">{i + 1}</span>
            {item}
          </li>
        ))}
      </ol>
    </Slide>
  );
}

function Stack() {
  return (
    <Slide
      kicker="What it is built with"
      title="One language, one site, tests beside it"
      say="You do not need to defend every tool. Each box is one job. TypeScript is the language. Next.js is the website and the API. Vitest checks the rules. GitHub Actions runs those checks. Vercel hosts the site."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Tool name="TypeScript" job="Types on the rules, the API, and the screens. Mistakes show up before you click." />
        <Tool name="React" job="The screens: landing, desk, dossiers, files, recorder." />
        <Tool name="Next.js" job="The site and the HTTP API in one project. Buttons call /api/requests." />
        <Tool name="Tailwind" job="The black, white, and red look. Layout only. No rules live in CSS." />
        <Tool name="Vitest" job="Tests that try to break the rules: empty title, illegal jump, wrong person, duplicate command, dead store." />
        <Tool name="GitHub + Vercel" job="Every push to main is checked, then published at architec-sigma.vercel.app." />
      </div>
    </Slide>
  );
}

function Layers() {
  return (
    <Slide
      kicker="How the code is split"
      title="The rules sit in the middle. The website plugs in."
      say="Read the left column top to bottom and point at the matching box. The pink box on the right is what happens when the save fails."
    >
      <Split
        notes={[
          ["1. Screens and API", "The desk and /api/requests. They take the click and the JSON. They do not decide if a jump is legal."],
          ["2. Use cases", "One function per job: create, assign, change status. Permission is checked here, before anything is saved."],
          ["3. Domain", "The law. Empty title, illegal jump, closed file. This box does not import React or a database."],
          ["4 and 5. Ports and adapters", "A port is a hole: “I need to save.” The adapter is today’s plug: memory. Swap it for SQL and the law stays."],
          ["Pink box", "If the store refuses, nothing is written and the site answers 503."],
        ]}
        src="/presentation/frontieres.png"
        alt="Boundaries of the requests module: UI and API, use cases, domain, ports, adapters, and the failure path to HTTP 503"
      />
    </Slide>
  );
}

function Path() {
  return (
    <Slide
      kicker="One request, from click to save"
      title="Follow one file down the drawing"
      say="You do not read every arrow. Tell the five bands. Green arrows are the happy path. Red dotted arrows are the refusals."
    >
      <Split
        notes={[
          ["Create", "Reeves posts a title and a description. The use case builds a NEW file and saves it. Answer 200."],
          ["Hale works it", "Assign makes it ASSIGNED. The next status call checks the key, the permission, then the lock: someone must already be assigned."],
          ["Cole seals it", "Only the supervisor may send CLOSED, and only from RESOLVED. Then it is saved."],
          ["Someone else opens it", "Reeves or Hale ask for a sealed file. The permission check says no. 403. Cole gets 200."],
          ["The store is dead", "The save never happens. The API says 503. The file is unchanged."],
        ]}
        src="/presentation/parcours-demande.png"
        alt="Sequence from creation to close: Reeves creates, Hale assigns and advances, Cole seals, a closed read is refused, a dead store returns 503"
      />
    </Slide>
  );
}

function States() {
  return (
    <Slide
      kicker="The only legal path"
      title="A file moves one step at a time"
      say="Point along the top row, then the two colored boxes. Any other jump is rejected."
    >
      <Split
        notes={[
          ["The row", "NEW, then assigned, then in progress, then resolved, then closed. No skipping."],
          ["Lock 1, green", "Work cannot start until someone is assigned. Taking a new file is what sets that."],
          ["Lock 2, red", "Only Cole can close, and the file must already be resolved. Hale gets 403. Cole skipping a step gets 409."],
          ["Closed", "Nobody edits it after that, not even Cole. Only Cole can open it. Everyone else sees the card and gets 403 if they try."],
        ]}
        src="/presentation/machine-etats.png"
        alt="State machine: NEW to ASSIGNED to IN_PROGRESS to RESOLVED to CLOSED, with the assignment guard and the supervisor-only close guard"
      />
    </Slide>
  );
}

function People() {
  return (
    <Slide
      kicker="The screen hides buttons. The server still checks."
      title="Three terminals, three clearances"
      say="The desk only shows the move that person can make. That is comfort. The real check is AuthorizationService, on the server, every time."
    >
      <div className="grid gap-3 md:grid-cols-3">
        <Card title="Reeves · clerk">
          Opens the files he filed. Notes are hidden. He does not take a file, move
          it, or open a sealed one. A file from another watch stays off his board.
        </Card>
        <Card title="Hale · analyst">
          Sees the whole open board, including Bay 2. Takes a file, starts the log,
          marks it contained, writes a note. Cannot seal. Cannot open a sealed file.
        </Card>
        <Card title="Cole · supervisor">
          Same work as Hale, plus seal. He is the only one who can open a closed
          file and read the seal note.
        </Card>
      </div>
    </Slide>
  );
}

function Safety() {
  return (
    <Slide
      kicker="Duplicates, outages, and the checks"
      title="A second click must not do the work twice"
      say="Two ideas. Idempotency: the same status command, same key, comes back with the first result and does not save again. Outage: if memory is switched off, the answer is 503 and the file is unchanged. Tests and CI exist so a later edit cannot quietly break that."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Same command, twice">
          Change of status carries an idempotency key. The app stores the request
          id, the new status, and who sent it. The same key with the same fingerprint
          returns the saved result. The same key with a different status is a
          conflict, 409. A refused command does not burn the key.
        </Card>
        <Card title="Store switched off">
          The memory adapter can be marked unavailable. Get, save, and list then
          fail. The use case does not invent a success. The API returns 503. The
          desk button “Cut recorder” is only a demo switch.
        </Card>
        <Card title="Tests">
          Valid create, empty title, illegal jump, agent trying to close, missing
          file, repeated command, dead store, notes hidden from the clerk, sealed
          file readable only by Cole.
        </Card>
        <Card title="CI">
          On every push and pull request: install, format, lint, tests, then build.
          One failure blocks the merge. Git stores the history. CI runs the checks.
          Vercel publishes main after that.
        </Card>
      </div>
    </Slide>
  );
}

function Demo() {
  return (
    <Slide
      kicker="Five minutes in the room"
      title="What to click"
      say="Leave this slide up only if you need the order. Then go to the desk. Say who you are before you click."
    >
      <ol className="space-y-2 text-xl md:text-2xl">
        {[
          "Open the site. The black hole is the front door. Enter the incident.",
          "You start as Reeves. Read a file. Notes are sealed. Bay 2 is missing.",
          "Switch to Hale. Bay 2 appears. Take a new file, start the log, mark it contained.",
          "Switch to Cole. Seal that file. Open the already sealed Pacific crate. Reeves and Hale cannot.",
          "Cut the recorder. The board goes red, 503. Restore it.",
          "If someone asks about the crew, open Dossiers. If they ask what the papers disagree on, open Files.",
        ].map((line, i) => (
          <li key={line}>
            <span className="mr-3 text-[#ff1a1a]">{i + 1}</span>
            {line}
          </li>
        ))}
      </ol>
    </Slide>
  );
}

function Slide({
  kicker,
  title,
  say,
  children,
}: {
  kicker: string;
  title: string;
  say: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col">
      <p className="kicker">{kicker}</p>
      <h1 className="tape-title mt-2 max-w-6xl text-5xl md:text-6xl">{title}</h1>
      <div className="mt-6 min-h-0 flex-1 overflow-auto">{children}</div>
      <p className="mt-4 max-w-5xl border-t border-white/10 pt-3 text-base text-white/55">
        Say: {say}
      </p>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-white/15 bg-black/40 p-4">
      <h2 className="tape-title text-2xl text-[#ff1a1a]">{title}</h2>
      <p className="mt-2 text-lg leading-snug text-white/85">{children}</p>
    </div>
  );
}

function Tool({ name, job }: { name: string; job: string }) {
  return (
    <div className="border border-white/15 p-4">
      <h2 className="tape-title text-3xl">{name}</h2>
      <p className="mt-2 text-lg text-white/75">{job}</p>
    </div>
  );
}

function Split({
  notes,
  src,
  alt,
}: {
  notes: [string, string][];
  src: string;
  alt: string;
}) {
  return (
    <div className="grid h-full min-h-0 gap-4 lg:grid-cols-[22rem_1fr]">
      <ol className="space-y-3 overflow-auto">
        {notes.map(([title, detail]) => (
          <li key={title}>
            <p className="tape-title text-xl text-[#ff1a1a]">{title}</p>
            <p className="text-lg leading-snug text-white/85">{detail}</p>
          </li>
        ))}
      </ol>
      <Diagram src={src} alt={alt} />
    </div>
  );
}

function Diagram({ src, alt }: { src: string; alt: string }) {
  return (
    // The hand-in drawings stay on a light panel so the small labels remain readable.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="mx-auto h-full max-h-[68vh] w-full bg-[#f6f4ef] object-contain"
    />
  );
}
