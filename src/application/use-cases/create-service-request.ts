import { ServiceRequest } from "@/src/domain/service-request";
import { DomainError } from "@/src/domain/errors";
import type { RequestRepository } from "../ports/request-repository";
import type { AuthorizationService } from "../ports/authorization";
import type { Actor, RequestCategory } from "@/src/domain/types";
import { ok, err, fromDomainError, type Result } from "../result";
import type { ServiceRequestProps } from "@/src/domain/service-request";

export type CreateServiceRequestInput = {
  id: string;
  title: string;
  description: string;
  category: RequestCategory;
  now: string;
};

export async function createServiceRequest(
  repo: RequestRepository,
  auth: AuthorizationService,
  actor: Actor,
  input: CreateServiceRequestInput,
): Promise<Result<ServiceRequestProps>> {
  if (!auth.can(actor, "CREATE_REQUEST")) {
    return err("FORBIDDEN", "Not allowed to create requests");
  }
  try {
    const entity = ServiceRequest.createNew({
      id: input.id,
      title: input.title,
      description: input.description,
      category: input.category,
      requesterId: actor.id,
      createdAt: input.now,
    });
    const props = entity.toProps();
    const saved = await repo.save(props);
    if (!saved.ok) {
      return err("PERSISTENCE", saved.error.message);
    }
    return ok(props);
  } catch (e) {
    if (e instanceof DomainError) return fromDomainError(e);
    throw e;
  }
}
