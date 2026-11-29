"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { CrtShell } from "@/components/CrtShell";
import { useApiFetch, useSession } from "@/lib/session";
import { CATEGORY_HELP, CATEGORY_LABELS, STATUS_READOUT } from "@/lib/categories";
import type { RequestStatus } from "@/src/domain/types";

type Detail = {
  id: string;
  title: string;
  description: string;
  category: keyof typeof CATEGORY_LABELS;
  status: RequestStatus;
  assignedAgentId: string | null;
  internalNotes: { body: string; authorId: string }[] | null;
};

export function RequestDetailClient() {
  const { id } = useParams<{ id: string }>();
  const apiFetch = useApiFetch();
  const { actor } = useSession();
  const [detail, setDetail] = useState<Detail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    const res = await apiFetch(`/api/requests/${id}`);
    const data = await res.json();
    if (!res.ok) {
      setError(data.error?.message ?? "Load failed");
      setDetail(null);
      return;
    }
    setDetail(data);
  }, [apiFetch, id]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [load, actor.id]);

  async function assign() {
    setActionError(null);
    const res = await apiFetch(`/api/requests/${id}/assign`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agent_id: actor.id }),
    });
    const data = await res.json();
    if (!res.ok) {
      setActionError(data.error?.message ?? "Assign failed");
      return;
    }
    setDetail(data);
  }

  async function status(next: RequestStatus) {
    setActionError(null);
    const res = await apiFetch(`/api/requests/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        new_status: next,
        idempotency_key: `change-${id}-${next}-${Date.now()}`,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setActionError(
        res.status === 503
          ? "Persistence is offline (503). The status was not changed."
          : (data.error?.message ?? "Status change failed"),
      );
      return;
    }
    setDetail(data);
  }

  async function addNote() {
    setActionError(null);
    const res = await apiFetch(`/api/requests/${id}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: note }),
    });
    const data = await res.json();
    if (!res.ok) {
      setActionError(data.error?.message ?? "Note failed");
      return;
    }
    setNote("");
    setDetail(data);
  }

  const canNotes = actor.role === "AGENT" || actor.role === "SUPERVISOR";

  return (
    <CrtShell>
      {error && <p className="alert mb-4">{error}</p>}
      {detail && (
        <section className="space-y-4">
          <div className="panel">
            <p className="kicker">{actor.displayName}</p>
            <p className="font-[family-name:var(--font-crt)] text-[var(--amber)]">
              {detail.id}
            </p>
            <h1 className="tape-title mt-2 text-5xl lg:text-6xl">{detail.title}</h1>
            <p className="mt-4 text-lg leading-relaxed">{detail.description}</p>
            <p className="mt-3 text-sm text-[var(--muted)]">
              <span className="pill">{STATUS_READOUT[detail.status]}</span>{" "}
              {CATEGORY_LABELS[detail.category]}
              {detail.assignedAgentId
                ? ` · assigned ${detail.assignedAgentId}`
                : " · unassigned"}
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {CATEGORY_HELP[detail.category]}
            </p>
          </div>

          {actionError && <p className="alert">{actionError}</p>}

          {detail.status !== "CLOSED" && canNotes && detail.status === "NEW" && (
            <ActionBtn onClick={() => void assign()} label="Take this file" />
          )}
          {canNotes && detail.status === "ASSIGNED" && (
            <ActionBtn
              onClick={() => void status("IN_PROGRESS")}
              label="Start the log"
            />
          )}
          {canNotes && detail.status === "IN_PROGRESS" && (
            <ActionBtn onClick={() => void status("RESOLVED")} label="Mark contained" />
          )}
          {actor.role === "SUPERVISOR" && detail.status === "RESOLVED" && (
            <ActionBtn onClick={() => void status("CLOSED")} label="Seal this file" />
          )}

          {detail.internalNotes ? (
            <NotesPanel notes={detail.internalNotes} />
          ) : (
            <p className="redact">internal notes redacted for this clearance</p>
          )}

          {canNotes && detail.status !== "CLOSED" && (
            <RestartNoteForm
              note={note}
              onNote={setNote}
              onSubmit={() => void addNote()}
            />
          )}
        </section>
      )}
    </CrtShell>
  );
}

function ActionBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="btn">
      {label}
    </button>
  );
}

function NotesPanel({ notes }: { notes: { body: string; authorId: string }[] }) {
  return (
    <div className="panel">
      <p className="kicker">Internal notes</p>
      <ul className="mt-3 space-y-2 text-lg">
        {notes.map((n, i) => (
          <li key={i}>
            [{n.authorId}] {n.body}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RestartNoteForm({
  note,
  onNote,
  onSubmit,
}: {
  note: string;
  onNote: (v: string) => void;
  onSubmit: () => void;
}) {
  return (
    <div className="panel">
      <label className="text-sm" htmlFor="note">
        Internal note, agents and the supervisor only
      </label>
      <textarea
        id="note"
        className="field mt-2"
        value={note}
        onChange={(e) => onNote(e.target.value)}
      />
      <button type="button" className="btn mt-2" onClick={onSubmit}>
        Add note
      </button>
    </div>
  );
}
