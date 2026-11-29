import type { RequestRepository } from "../ports/request-repository";
import type { AuthorizationService } from "../ports/authorization";
import type { Actor } from "@/src/domain/types";
import { ok, err, type Result } from "../result";
import type { ServiceRequestProps } from "@/src/domain/service-request";
import type { InternalNote } from "@/src/domain/internal-note";

export type RequestView = Omit<ServiceRequestProps, "internalNotes"> & {
  internalNotes: InternalNote[] | null;
};

export async function getServiceRequest(
  repo: RequestRepository,
  auth: AuthorizationService,
  actor: Actor,
  id: string,
): Promise<Result<RequestView>> {
  const loaded = await repo.getById(id);
  if (!loaded.ok) {
    return err("PERSISTENCE", loaded.error.message);
  }
  if (!loaded.value) {
    return err("NOT_FOUND", `Request ${id} not found`);
  }
  if (!auth.can(actor, "READ_REQUEST", loaded.value)) {
    return err("FORBIDDEN", "Not allowed to read this request");
  }
  const canSeeNotes = auth.can(actor, "ADD_INTERNAL_NOTE", loaded.value);
  const view: RequestView = {
    ...loaded.value,
    internalNotes: canSeeNotes ? loaded.value.internalNotes : null,
  };
  return ok(view);
}
