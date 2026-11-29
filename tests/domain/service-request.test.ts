import { describe, it, expect } from "vitest";
import { ServiceRequest } from "@/src/domain/service-request";
import { DomainError } from "@/src/domain/errors";
import { createInternalNote } from "@/src/domain/internal-note";

const now = "2026-01-01T00:00:00.000Z";

function fresh() {
  return ServiceRequest.createNew({
    id: "REQ-1",
    title: "Black box fragment 7",
    description: "Need vault access",
    category: "BLACK_BOX_ACCESS",
    requesterId: "employee-1",
    createdAt: now,
  });
}

describe("ServiceRequest", () => {
  it("creates valid request", () => {
    const r = fresh();
    expect(r.status).toBe("NEW");
  });

  it("rejects empty title", () => {
    expect(() =>
      ServiceRequest.createNew({
        id: "REQ-2",
        title: "  ",
        description: "x",
        category: "GENERAL_INQUIRY",
        requesterId: "e",
        createdAt: now,
      }),
    ).toThrow(DomainError);
  });

  it("requires assign before IN_PROGRESS", () => {
    const r = fresh();
    expect(() => r.changeStatus("IN_PROGRESS", now)).toThrow(DomainError);
  });

  it("forbids NEW to IN_PROGRESS transition", () => {
    const r = fresh();
    r.assign("agent-17", now);
    r.changeStatus("IN_PROGRESS", now);
    expect(r.status).toBe("IN_PROGRESS");
  });

  it("requires RESOLVED before CLOSED", () => {
    const r = fresh();
    r.assign("agent-17", now);
    r.changeStatus("IN_PROGRESS", now);
    expect(() => r.changeStatus("CLOSED", now)).toThrow(DomainError);
  });

  it("forbids agent edits when CLOSED", () => {
    const r = fresh();
    r.assign("agent-17", now);
    r.changeStatus("IN_PROGRESS", now);
    r.changeStatus("RESOLVED", now);
    r.changeStatus("CLOSED", now);
    expect(() => r.assign("agent-18", now)).toThrow(DomainError);
  });

  it("adds internal note when open", () => {
    const r = fresh();
    const note = createInternalNote("n1", "agent-17", "Keys in vents", now);
    r.addNote(note, now);
    expect(r.internalNotes).toHaveLength(1);
  });
});
