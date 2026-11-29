import type { RequestRepository, RequestListFilter } from "../ports/request-repository";
import type { AuthorizationService } from "../ports/authorization";
import type { Actor } from "@/src/domain/types";
import { ok, err, type Result } from "../result";
import type { ServiceRequestProps } from "@/src/domain/service-request";

export async function listServiceRequests(
  repo: RequestRepository,
  auth: AuthorizationService,
  actor: Actor,
  filter: RequestListFilter,
): Promise<Result<ServiceRequestProps[]>> {
  if (!auth.can(actor, "LIST_REQUESTS")) {
    return err("FORBIDDEN", "Not allowed to list requests");
  }
  const effectiveFilter = { ...filter };
  if (actor.role === "EMPLOYEE") {
    effectiveFilter.requesterId = actor.id;
  }
  const listed = await repo.list(effectiveFilter);
  if (!listed.ok) {
    return err("PERSISTENCE", listed.error.message);
  }
  const items = listed.value.map((r) => ({
    ...r,
    internalNotes: actor.role === "EMPLOYEE" ? [] : r.internalNotes,
  }));
  return ok(items);
}
