import type { ServiceRequestProps } from "@/src/domain/service-request";
import type { RequestStatus } from "@/src/domain/types";

export type RequestListFilter = {
  status?: RequestStatus;
  requesterId?: string;
  assignedAgentId?: string;
  category?: string;
};

export type PersistenceError = {
  kind: "PERSISTENCE";
  message: string;
};

export type RepositoryResult<T> =
  { ok: true; value: T } | { ok: false; error: PersistenceError };

export interface RequestRepository {
  getById(id: string): Promise<RepositoryResult<ServiceRequestProps | null>>;
  save(request: ServiceRequestProps): Promise<RepositoryResult<void>>;
  list(filter: RequestListFilter): Promise<RepositoryResult<ServiceRequestProps[]>>;
  setUnavailable(unavailable: boolean): void;
}
