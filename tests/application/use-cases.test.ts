import { describe, it, expect, beforeEach } from "vitest";
import { resetApplicationDepsForTests } from "@/src/infrastructure/composition";
import { createServiceRequest } from "@/src/application/use-cases/create-service-request";
import { getServiceRequest } from "@/src/application/use-cases/get-service-request";
import { assignServiceRequest } from "@/src/application/use-cases/assign-service-request";
import { changeRequestStatus } from "@/src/application/use-cases/change-request-status";
import type { Actor } from "@/src/domain/types";

const now = "2026-01-01T00:00:00.000Z";

const employee: Actor = {
  id: "employee-1",
  role: "EMPLOYEE",
  displayName: "Clerk",
};
const agent: Actor = {
  id: "agent-17",
  role: "AGENT",
  displayName: "Analyst",
};
const supervisor: Actor = {
  id: "supervisor-3",
  role: "SUPERVISOR",
  displayName: "Director",
};

describe("use cases", () => {
  beforeEach(() => {
    resetApplicationDepsForTests();
  });

  it("valid create", async () => {
    const { repo, auth } = resetApplicationDepsForTests();
    const result = await createServiceRequest(repo, auth, employee, {
      id: "REQ-A",
      title: "Key containment",
      description: "Bay 3 breach",
      category: "KEY_CONTAINMENT",
      now,
    });
    expect(result.ok).toBe(true);
  });

  it("invalid create", async () => {
    const { repo, auth } = resetApplicationDepsForTests();
    const result = await createServiceRequest(repo, auth, employee, {
      id: "REQ-B",
      title: "",
      description: "x",
      category: "GENERAL_INQUIRY",
      now,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.code).toBe("VALIDATION");
  });

  it("forbidden transition via change status", async () => {
    const deps = resetApplicationDepsForTests();
    await createServiceRequest(deps.repo, deps.auth, employee, {
      id: "REQ-C",
      title: "Archive",
      description: "Crew list mismatch",
      category: "ARCHIVE_DISCREPANCY",
      now,
    });
    const bad = await changeRequestStatus(
      deps.repo,
      deps.auth,
      deps.idempotency,
      agent,
      {
        requestId: "REQ-C",
        newStatus: "IN_PROGRESS",
        idempotencyKey: "k1",
        now,
      },
    );
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error.code).toBe("INVALID_TRANSITION");
  });

  it("supervisor only close", async () => {
    const deps = resetApplicationDepsForTests();
    await createServiceRequest(deps.repo, deps.auth, employee, {
      id: "REQ-D",
      title: "Comms",
      description: "Downlink",
      category: "COMMS_INCIDENT",
      now,
    });
    await assignServiceRequest(deps.repo, deps.auth, agent, "REQ-D", "agent-17", now);
    await changeRequestStatus(deps.repo, deps.auth, deps.idempotency, agent, {
      requestId: "REQ-D",
      newStatus: "IN_PROGRESS",
      idempotencyKey: "k2",
      now,
    });
    await changeRequestStatus(deps.repo, deps.auth, deps.idempotency, agent, {
      requestId: "REQ-D",
      newStatus: "RESOLVED",
      idempotencyKey: "k3",
      now,
    });
    const agentClose = await changeRequestStatus(
      deps.repo,
      deps.auth,
      deps.idempotency,
      agent,
      {
        requestId: "REQ-D",
        newStatus: "CLOSED",
        idempotencyKey: "k4",
        now,
      },
    );
    expect(agentClose.ok).toBe(false);
    if (!agentClose.ok) expect(agentClose.error.code).toBe("FORBIDDEN");

    const supClose = await changeRequestStatus(
      deps.repo,
      deps.auth,
      deps.idempotency,
      supervisor,
      {
        requestId: "REQ-D",
        newStatus: "CLOSED",
        idempotencyKey: "k5",
        now,
      },
    );
    expect(supClose.ok).toBe(true);
  });

  it("read not found", async () => {
    const deps = resetApplicationDepsForTests();
    const result = await getServiceRequest(deps.repo, deps.auth, agent, "REQ-Z");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.code).toBe("NOT_FOUND");
  });

  it("idempotent replay", async () => {
    const deps = resetApplicationDepsForTests();
    await createServiceRequest(deps.repo, deps.auth, employee, {
      id: "REQ-E",
      title: "Vault",
      description: "Hardware",
      category: "HARDWARE_VAULT",
      now,
    });
    await assignServiceRequest(deps.repo, deps.auth, agent, "REQ-E", "agent-17", now);
    const input = {
      requestId: "REQ-E",
      newStatus: "IN_PROGRESS" as const,
      idempotencyKey: "dup-key",
      now,
    };
    const first = await changeRequestStatus(
      deps.repo,
      deps.auth,
      deps.idempotency,
      agent,
      input,
    );
    const second = await changeRequestStatus(
      deps.repo,
      deps.auth,
      deps.idempotency,
      agent,
      input,
    );
    expect(first.ok && second.ok).toBe(true);
    if (first.ok && second.ok) {
      expect(second.value.status).toBe(first.value.status);
    }
  });

  it("persistence failure", async () => {
    const deps = resetApplicationDepsForTests();
    deps.repo.setUnavailable(true);
    const result = await createServiceRequest(deps.repo, deps.auth, employee, {
      id: "REQ-F",
      title: "x",
      description: "y",
      category: "GENERAL_INQUIRY",
      now,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.code).toBe("PERSISTENCE");
  });

  it("only a supervisor can open a sealed file", async () => {
    const deps = resetApplicationDepsForTests();
    await createServiceRequest(deps.repo, deps.auth, employee, {
      id: "REQ-H",
      title: "Sealed crate",
      description: "Closed by the supervisor",
      category: "HARDWARE_VAULT",
      now,
    });
    await assignServiceRequest(deps.repo, deps.auth, agent, "REQ-H", "agent-17", now);
    await changeRequestStatus(deps.repo, deps.auth, deps.idempotency, agent, {
      requestId: "REQ-H",
      newStatus: "IN_PROGRESS",
      idempotencyKey: "seal-1",
      now,
    });
    await changeRequestStatus(deps.repo, deps.auth, deps.idempotency, agent, {
      requestId: "REQ-H",
      newStatus: "RESOLVED",
      idempotencyKey: "seal-2",
      now,
    });
    await changeRequestStatus(deps.repo, deps.auth, deps.idempotency, supervisor, {
      requestId: "REQ-H",
      newStatus: "CLOSED",
      idempotencyKey: "seal-3",
      now,
    });
    const clerk = await getServiceRequest(deps.repo, deps.auth, employee, "REQ-H");
    const analyst = await getServiceRequest(deps.repo, deps.auth, agent, "REQ-H");
    const director = await getServiceRequest(deps.repo, deps.auth, supervisor, "REQ-H");
    expect(clerk.ok).toBe(false);
    expect(analyst.ok).toBe(false);
    expect(director.ok).toBe(true);
  });

  it("hides internal notes from employee", async () => {
    const deps = resetApplicationDepsForTests();
    await createServiceRequest(deps.repo, deps.auth, employee, {
      id: "REQ-G",
      title: "Note test",
      description: "desc",
      category: "GENERAL_INQUIRY",
      now,
    });
    await assignServiceRequest(deps.repo, deps.auth, agent, "REQ-G", "agent-17", now);
    const { addInternalNote } =
      await import("@/src/application/use-cases/add-internal-note");
    await addInternalNote(
      deps.repo,
      deps.auth,
      agent,
      "REQ-G",
      "n1",
      "Classified: Keys pattern",
      now,
    );
    const view = await getServiceRequest(deps.repo, deps.auth, employee, "REQ-G");
    expect(view.ok).toBe(true);
    if (view.ok) expect(view.value.internalNotes).toBeNull();
  });
});
