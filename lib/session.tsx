"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Role } from "@/src/domain/types";

export type SessionActor = {
  id: string;
  role: Role;
  displayName: string;
};

const PRESETS: SessionActor[] = [
  { id: "employee-1", role: "EMPLOYEE", displayName: "Vault clerk Reeves" },
  { id: "agent-17", role: "AGENT", displayName: "Recovery analyst Hale" },
  { id: "supervisor-3", role: "SUPERVISOR", displayName: "Desk supervisor Cole" },
];

type SessionCtx = {
  actor: SessionActor;
  setActor: (a: SessionActor) => void;
  presets: SessionActor[];
  headers: HeadersInit;
};

const SessionContext = createContext<SessionCtx | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [actor, setActor] = useState<SessionActor>(PRESETS[0]);

  const headers = useMemo(
    (): HeadersInit => ({
      "x-actor-id": actor.id,
      "x-actor-role": actor.role,
      "x-actor-name": actor.displayName,
    }),
    [actor],
  );

  const value = useMemo(
    () => ({
      actor,
      setActor,
      presets: PRESETS,
      headers,
    }),
    [actor, headers],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession outside provider");
  return ctx;
}

export function useApiFetch() {
  const { headers } = useSession();
  return useCallback(
    async (input: string, init?: RequestInit) => {
      const merged = new Headers(init?.headers);
      const authHeaders = new Headers(headers);
      authHeaders.forEach((v, k) => merged.set(k, v));
      return fetch(input, { ...init, headers: merged });
    },
    [headers],
  );
}
