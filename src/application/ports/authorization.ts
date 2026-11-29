import type { Actor } from "@/src/domain/types";
import type { ServiceRequestProps } from "@/src/domain/service-request";
import type { RequestStatus } from "@/src/domain/types";

export type AuthorizationAction =
  | "CREATE_REQUEST"
  | "READ_REQUEST"
  | "LIST_REQUESTS"
  | "ASSIGN_REQUEST"
  | "CHANGE_STATUS"
  | "ADD_INTERNAL_NOTE"
  | "CLOSE_REQUEST";

export interface AuthorizationService {
  can(
    actor: Actor,
    action: AuthorizationAction,
    resource?: ServiceRequestProps | null,
    extra?: { newStatus?: RequestStatus },
  ): boolean;
}
