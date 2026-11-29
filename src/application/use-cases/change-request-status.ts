import { ServiceRequest } from "@/src/domain/service-request";
import { DomainError } from "@/src/domain/errors";
import type { RequestRepository } from "../ports/request-repository";
import type { AuthorizationService } from "../ports/authorization";
import type { IdempotencyStore } from "../ports/idempotency-store";
import type { Actor, RequestStatus } from "@/src/domain/types";
import { ok, err, fromDomainError, type Result } from "../result";
import type { ServiceRequestProps } from "@/src/domain/service-request";

export type ChangeRequestStatusInput = {
  requestId: string;
  newStatus: RequestStatus;
  idempotencyKey: string;
  now: string;
};

function fingerprint(input: ChangeRequestStatusInput, actorId: string): string {
  return `${input.requestId}|${input.newStatus}|${actorId}`;
}

export async function changeRequestStatus(
  repo: RequestRepository,
  auth: AuthorizationService,
  idempotency: IdempotencyStore,
  actor: Actor,
  input: ChangeRequestStatusInput,
): Promise<Result<ServiceRequestProps>> {
  const fp = fingerprint(input, actor.id);
  const existing = idempotency.get<ServiceRequestProps>(input.idempotencyKey);
  if (existing) {
    if (existing.fingerprint === fp) {
      return ok(existing.result);
    }
    return err("CONFLICT", "Idempotency key already used with different payload");
  }

  const loaded = await repo.getById(input.requestId);
  if (!loaded.ok) return err("PERSISTENCE", loaded.error.message);
  if (!loaded.value) return err("NOT_FOUND", `Request ${input.requestId} not found`);

  const action = input.newStatus === "CLOSED" ? "CLOSE_REQUEST" : "CHANGE_STATUS";
  if (!auth.can(actor, action, loaded.value, { newStatus: input.newStatus })) {
    return err("FORBIDDEN", "Not allowed to change status");
  }

  try {
    const entity = ServiceRequest.rehydrate(loaded.value);
    entity.changeStatus(input.newStatus, input.now);
    const props = entity.toProps();
    const saved = await repo.save(props);
    if (!saved.ok) return err("PERSISTENCE", saved.error.message);
    idempotency.put({
      key: input.idempotencyKey,
      fingerprint: fp,
      result: props,
      createdAt: input.now,
    });
    return ok(props);
  } catch (e) {
    if (e instanceof DomainError) return fromDomainError(e);
    throw e;
  }
}
