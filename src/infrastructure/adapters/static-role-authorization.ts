import type {
  AuthorizationService,
  AuthorizationAction,
} from "@/src/application/ports/authorization";
import type { ServiceRequestProps } from "@/src/domain/service-request";
import type { Actor, RequestStatus, Role } from "@/src/domain/types";

export class StaticRoleAuthorizationAdapter implements AuthorizationService {
  can(
    actor: Actor,
    action: AuthorizationAction,
    resource?: ServiceRequestProps | null,
    extra?: { newStatus?: RequestStatus },
  ): boolean {
    const role = actor.role;
    switch (action) {
      case "CREATE_REQUEST":
        return role === "EMPLOYEE" || role === "AGENT" || role === "SUPERVISOR";
      case "READ_REQUEST":
        return this.canRead(actor, resource);
      case "LIST_REQUESTS":
        return role === "EMPLOYEE" || role === "AGENT" || role === "SUPERVISOR";
      case "ASSIGN_REQUEST":
        return role === "AGENT" || role === "SUPERVISOR";
      case "CHANGE_STATUS":
        return this.canChangeStatus(role, extra?.newStatus);
      case "CLOSE_REQUEST":
        return role === "SUPERVISOR" && extra?.newStatus === "CLOSED";
      case "ADD_INTERNAL_NOTE":
        return role === "AGENT" || role === "SUPERVISOR";
      default:
        return false;
    }
  }

  private canRead(actor: Actor, resource?: ServiceRequestProps | null): boolean {
    if (!resource) return false;
    if (resource.status === "CLOSED") {
      return actor.role === "SUPERVISOR";
    }
    if (actor.role === "EMPLOYEE") {
      return resource.requesterId === actor.id;
    }
    return actor.role === "AGENT" || actor.role === "SUPERVISOR";
  }

  private canChangeStatus(role: Role, newStatus?: RequestStatus): boolean {
    if (!newStatus) return false;
    if (newStatus === "CLOSED") {
      return role === "SUPERVISOR";
    }
    if (newStatus === "RESOLVED") {
      return role === "AGENT" || role === "SUPERVISOR";
    }
    if (newStatus === "IN_PROGRESS") {
      return role === "AGENT" || role === "SUPERVISOR";
    }
    if (newStatus === "ASSIGNED") {
      return role === "AGENT" || role === "SUPERVISOR";
    }
    return false;
  }
}
