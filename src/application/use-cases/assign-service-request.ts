import { ServiceRequest } from "@/src/domain/service-request";
import { DomainError } from "@/src/domain/errors";
import type { RequestRepository } from "../ports/request-repository";
import type { AuthorizationService } from "../ports/authorization";
import type { Actor } from "@/src/domain/types";
import { ok, err, fromDomainError, type Result } from "../result";
import type { ServiceRequestProps } from "@/src/domain/service-request";

export async function assignServiceRequest(
  repo: RequestRepository,
  auth: AuthorizationService,
  actor: Actor,
  requestId: string,
  agentId: string,
  now: string,
): Promise<Result<ServiceRequestProps>> {
  const loaded = await repo.getById(requestId);
  if (!loaded.ok) return err("PERSISTENCE", loaded.error.message);
  if (!loaded.value) return err("NOT_FOUND", `Request ${requestId} not found`);
  if (!auth.can(actor, "ASSIGN_REQUEST", loaded.value)) {
    return err("FORBIDDEN", "Not allowed to assign this request");
  }
  try {
    const entity = ServiceRequest.rehydrate(loaded.value);
    entity.assign(agentId, now);
    const props = entity.toProps();
    const saved = await repo.save(props);
    if (!saved.ok) return err("PERSISTENCE", saved.error.message);
    return ok(props);
  } catch (e) {
    if (e instanceof DomainError) return fromDomainError(e);
    throw e;
  }
}
