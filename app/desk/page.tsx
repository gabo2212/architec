"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CrtShell } from "@/components/CrtShell";
import { TapePlayer } from "@/components/TapePlayer";
import { CATEGORY_LABELS, STATUS_READOUT, THREAT_LABEL } from "@/lib/categories";
import { useApiFetch, useSession } from "@/lib/session";
import type { RequestCategory, RequestStatus } from "@/src/domain/types";

type Note = { body: string; authorId: string };

type Row = {
  id: string;
  title: string;
  description: string;
  status: RequestStatus;
  category: RequestCategory;
  assignedAgentId: string | null;
  requesterId: string;
  internalNotes: Note[];
};

const FEED = [
  "EARLY 2011 DEPARTURE — DAY WITHHELD",
  "JULY DIVERSION — DAY APPROXIMATE",
  "SCI-0824 — MOVEMENT UNDER THE ICE, NO SAMPLE",
  "27 AUGUST REEL AND 29 AUGUST 07:30 ARE TWO TAPES",
  "28 AUGUST — NO PAGE IN THE DRAWER",
  "POD TRACK ENDS 9 SEPTEMBER — ARRIVAL BLANK",
  "CASE BAKER ON THE SURVIVOR ROLL — RETURN UNDATED",
  "PACIFIC CRATE SEALED — CREW NOT IN THE NET",
  "BAY 2 VENT SPIKE — NOT ON THE CLERK TERMINAL",
  "WRECK, PHAETHON, SC-84, AND 2167 KEPT APART",
];

export default function DeskPage() {
  const apiFetch = useApiFetch();
  const { actor, setActor, presets } = useSession();
  const [rows, setRows] = useState<Row[]>([]);
  const [vaultDown, setVaultDown] = useState(false);
  const [filter, setFilter] = useState<RequestStatus | "ALL">("ALL");
  const [notices, setNotices] = useState<Record<string, string>>({});
  const [hitId, setHitId] = useState<string | null>(null);
  const [glitch, setGlitch] = useState(false);
  const [feedIndex, setFeedIndex] = useState(0);
  const [playback, setPlayback] = useState(false);

  const load = useCallback(async () => {
    const query = filter === "ALL" ? "" : `?status=${filter}`;
    const res = await apiFetch(`/api/requests${query}`);
    const data = await res.json();
    if (res.status === 503) {
      setVaultDown(true);
      setRows([]);
      return;
    }
    setVaultDown(false);
    if (!res.ok) {
      setNotices({ board: data.error?.message ?? "The board could not be read." });
      return;
    }
    setRows(data);
  }, [apiFetch, filter]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [load, actor.id]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFeedIndex((index) => (index + 1) % FEED.length);
    }, 10000);
    return () => window.clearInterval(timer);
  }, []);

  const ordered = useMemo(() => {
    return [...rows].sort((a, b) => {
      const rank = (row: Row) =>
        row.category === "LONE_SURVIVOR_REVIEW" || row.category === "KEY_CONTAINMENT"
          ? 0
          : 1;
      return rank(a) - rank(b);
    });
  }, [rows]);

  function switchTerminal(preset: (typeof presets)[number]) {
    setGlitch(true);
    setActor(preset);
    window.setTimeout(() => setGlitch(false), 280);
  }

  async function postJson(url: string, body: unknown, cardId: string) {
    setHitId(cardId);
    window.setTimeout(() => setHitId(null), 450);
    const res = await apiFetch(url, {
      method: url.endsWith("/notes") ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (res.status === 503) {
      setVaultDown(true);
      setRows([]);
      return false;
    }
    if (!res.ok) {
      const refused =
        res.status === 403
          ? url.endsWith("/assign")
            ? "403 — only Hale or Cole can take a file. You are on the clerk terminal."
            : "403 — only Cole can seal a file."
          : `${res.status} — ${data.error?.message ?? "Refused"}`;
      setNotices((current) => ({ ...current, [cardId]: refused }));
      return false;
    }
    setNotices((current) => {
      const next = { ...current };
      delete next[cardId];
      return next;
    });
    await load();
    return true;
  }

  async function setVault(unavailable: boolean) {
    await apiFetch("/api/dev/persistence", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ unavailable }),
    });
    setVaultDown(unavailable);
    if (!unavailable) await load();
    else setRows([]);
  }

  const plate =
    actor.role === "EMPLOYEE"
      ? "CLERK: OWN FILES ONLY · NOTES REDACTED"
      : actor.role === "AGENT"
        ? "ANALYST: FULL QUEUE · TAKE / LOG / RESOLVE"
        : "SUPERVISOR: FULL QUEUE · SEAL AUTHORITY";

  return (
    <CrtShell>
      <div className={glitch ? "board-glitch" : undefined}>
        <section className="role-plate mb-3">
          <p className="kicker">Who is at the terminal</p>
          <p className="tape-title text-5xl sm:text-6xl">{actor.displayName}</p>
          <p className="mt-2 text-lg text-white/80">{plate}</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Terminal">
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="ship-switch"
                aria-pressed={actor.id === preset.id}
                onClick={() => switchTerminal(preset)}
              >
                {preset.displayName.split(" ").slice(-1)}
              </button>
            ))}
          </div>
        </section>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-lg text-white/75">
          <p aria-live="polite">{FEED[feedIndex]}</p>
          <div className="flex gap-2">
            <button type="button" className="btn" onClick={() => setPlayback(true)}>
              Play tapes
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => void setVault(!vaultDown)}
            >
              {vaultDown ? "Restore recorder" : "Cut recorder"}
            </button>
          </div>
        </div>

        {vaultDown ? (
          <div className="offline-screen">
            <div>
              <p className="tape-title text-6xl text-[#ff1a1a]">Black box offline</p>
              <p className="mt-4 text-2xl">503 — contact ground control</p>
              <button
                type="button"
                className="ship-switch ship-switch-hazard mt-6"
                onClick={() => void setVault(false)}
              >
                Restore vault link
              </button>
            </div>
          </div>
        ) : (
          <>
            <label className="mb-4 flex items-center gap-3 text-lg text-white/75">
              Show
              <select
                className="field max-w-md"
                value={filter}
                onChange={(event) =>
                  setFilter(event.target.value as RequestStatus | "ALL")
                }
              >
                <option value="ALL">Every open file</option>
                {(
                  ["NEW", "ASSIGNED", "IN_PROGRESS", "RESOLVED", "CLOSED"] as const
                ).map((status) => (
                  <option key={status} value={status}>
                    {STATUS_READOUT[status]}
                  </option>
                ))}
              </select>
            </label>
            {actor.role === "EMPLOYEE" && (
              <p className="mb-4 text-lg text-white/75">
                You can read the files you opened. Hale works them. Cole seals them. One
                file from another watch is hidden.
              </p>
            )}
            <ul className="grid gap-5">
              {ordered.map((row) => (
                <FileCard
                  key={row.id}
                  row={row}
                  role={actor.role}
                  notice={notices[row.id]}
                  hot={hitId === row.id}
                  onAssign={() =>
                    void postJson(
                      `/api/requests/${row.id}/assign`,
                      { agent_id: actor.id },
                      row.id,
                    )
                  }
                  onStatus={(next) =>
                    void postJson(
                      `/api/requests/${row.id}/status`,
                      {
                        new_status: next,
                        idempotency_key: `desk-${row.id}-${next}-${Date.now()}`,
                      },
                      row.id,
                    )
                  }
                />
              ))}
            </ul>
          </>
        )}
      </div>
      {playback && (
        <div className="fixed inset-0 z-50 overflow-auto bg-black/95 p-6">
          <button type="button" className="btn mb-4" onClick={() => setPlayback(false)}>
            Close playback
          </button>
          <TapePlayer />
        </div>
      )}
    </CrtShell>
  );
}

function nextStep(
  row: Row,
  role: "EMPLOYEE" | "AGENT" | "SUPERVISOR",
  onAssign: () => void,
  onStatus: (next: RequestStatus) => void,
) {
  if (row.status === "CLOSED" || role === "EMPLOYEE") return null;
  if (row.status === "NEW") {
    return (
      <button type="button" className="btn" onClick={onAssign}>
        Take this file
      </button>
    );
  }
  if (row.status === "ASSIGNED") {
    return (
      <button type="button" className="btn" onClick={() => onStatus("IN_PROGRESS")}>
        Start the log
      </button>
    );
  }
  if (row.status === "IN_PROGRESS") {
    return (
      <button type="button" className="btn" onClick={() => onStatus("RESOLVED")}>
        Mark contained
      </button>
    );
  }
  if (role === "SUPERVISOR") {
    return (
      <button type="button" className="btn" onClick={() => onStatus("CLOSED")}>
        Seal this file
      </button>
    );
  }
  return null;
}

function FileCard({
  row,
  role,
  notice,
  hot,
  onAssign,
  onStatus,
}: {
  row: Row;
  role: "EMPLOYEE" | "AGENT" | "SUPERVISOR";
  notice?: string;
  hot: boolean;
  onAssign: () => void;
  onStatus: (next: RequestStatus) => void;
}) {
  const threat = THREAT_LABEL[row.category];
  const breathing =
    row.category === "KEY_CONTAINMENT" || row.category === "LONE_SURVIVOR_REVIEW";
  return (
    <li
      className={`file-card ${breathing ? "file-card-hot" : ""} ${hot ? "file-card-hit" : ""}`}
    >
      <div className="flex items-start gap-4">
        {row.category === "KEY_CONTAINMENT" && (
          <Image
            src="/crew/key-hostile.png"
            alt="Recovered key"
            width={88}
            height={88}
            className="shrink-0 object-contain"
            style={{ width: 88, height: 88 }}
          />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="kicker">{row.id}</p>
              <h2 className="tape-title mt-2 text-4xl lg:text-5xl">{row.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-white/80">
                {row.description}
              </p>
            </div>
            <div className="text-right">
              <p className="pill">{STATUS_READOUT[row.status]}</p>
              <p className="mt-2 text-sm tracking-[0.16em] text-[#ff1a1a]">{threat}</p>
              <p className="mt-1 text-base text-white/70">
                {CATEGORY_LABELS[row.category]}
              </p>
            </div>
          </div>
          {row.status === "CLOSED" && (
            <p className="seal-stamp mt-3">Classified — supervisor seal</p>
          )}
          {role === "EMPLOYEE" ? (
            <p className="mt-4 text-base text-white/55">Notes sealed on this terminal.</p>
          ) : (
            row.internalNotes[0] && (
              <p className="mt-4 text-base text-white/75">
                Latest note: {row.internalNotes[row.internalNotes.length - 1].body}
              </p>
            )
          )}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {nextStep(row, role, onAssign, onStatus)}
            {row.status !== "CLOSED" || role === "SUPERVISOR" ? (
              <Link
                href={`/requests/${row.id}`}
                className="text-lg text-white/75 underline"
              >
                Read the file
              </Link>
            ) : (
              <p className="text-lg text-white/55">Sealed. Only Cole can open it.</p>
            )}
          </div>
          {notice && <p className="alert mt-3">{notice}</p>}
        </div>
      </div>
    </li>
  );
}
