import { describe, it, expect } from "vitest";
import { statusForError } from "@/src/infrastructure/http/map-result-to-response";

describe("UI/API error mapping", () => {
  it("maps persistence to 503 for dependency unavailable display", () => {
    expect(statusForError("PERSISTENCE")).toBe(503);
  });

  it("maps forbidden to 403", () => {
    expect(statusForError("FORBIDDEN")).toBe(403);
  });
});
