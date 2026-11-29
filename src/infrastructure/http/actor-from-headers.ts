import type { Actor, Role } from "@/src/domain/types";
import { ROLES } from "@/src/domain/types";

const DEV_ACTORS: Record<string, Actor> = {
  "employee-1": {
    id: "employee-1",
    role: "EMPLOYEE",
    displayName: "Vault clerk Reeves",
  },
  "agent-17": {
    id: "agent-17",
    role: "AGENT",
    displayName: "Recovery analyst Hale",
  },
  "supervisor-3": {
    id: "supervisor-3",
    role: "SUPERVISOR",
    displayName: "Desk supervisor Cole",
  },
};

export function actorFromHeaders(headers: Headers): Actor | null {
  const id = headers.get("x-actor-id");
  const roleHeader = headers.get("x-actor-role") as Role | null;
  if (!id) return null;
  if (DEV_ACTORS[id]) return DEV_ACTORS[id];
  if (roleHeader && ROLES.includes(roleHeader)) {
    return {
      id,
      role: roleHeader,
      displayName: headers.get("x-actor-name") ?? id,
    };
  }
  return null;
}

export function listDevActors(): Actor[] {
  return Object.values(DEV_ACTORS);
}
