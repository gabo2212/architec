import { ServiceRequest } from "@/src/domain/service-request";
import { createInternalNote } from "@/src/domain/internal-note";
import { DomainError } from "@/src/domain/errors";
import type { RequestRepository } from "../ports/request-repository";
import type { AuthorizationService } from "../ports/authorization";
import type { Actor } from "@/src/domain/types";
import { ok, err, fromDomainError, type Result } from "../result";
import type { ServiceRequestProps } from "@/src/domain/service-request";

export async function addInternalNote(
  repo: RequestRepository,
  auth: AuthorizationService,
  actor: Actor,
  requestId: string,
  noteId: string,
  body: string,
  now: string,
): Promise<Result<ServiceRequestProps>> {
  const loaded = await repo.getById(requestId);
  if (!loaded.ok) return err("PERSISTENCE", loaded.error.message);
  if (!loaded.value) return err("NOT_FOUND", `Request ${requestId} not found`);
  if (!auth.can(actor, "ADD_INTERNAL_NOTE", loaded.value)) {
    return err("FORBIDDEN", "Not allowed to add internal notes");
  }
  try {
    const entity = ServiceRequest.rehydrate(loaded.value);
    const note = createInternalNote(noteId, actor.id, body, now);
    entity.addNote(note, now);
    const props = entity.toProps();
    const saved = await repo.save(props);
    if (!saved.ok) return err("PERSISTENCE", saved.error.message);
    return ok(props);
  } catch (e) {
    if (e instanceof DomainError) return fromDomainError(e);
    if (e instanceof Error) return err("VALIDATION", e.message);
    throw e;
  }
}
