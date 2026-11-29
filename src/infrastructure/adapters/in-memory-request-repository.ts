import type {
  RequestListFilter,
  RequestRepository,
  RepositoryResult,
} from "@/src/application/ports/request-repository";
import type { ServiceRequestProps } from "@/src/domain/service-request";

export class InMemoryRequestRepository implements RequestRepository {
  private store = new Map<string, ServiceRequestProps>();
  private unavailable = false;

  setUnavailable(unavailable: boolean): void {
    this.unavailable = unavailable;
  }

  private fail(): RepositoryResult<never> {
    return {
      ok: false,
      error: {
        kind: "PERSISTENCE",
        message: "Persistence adapter is unavailable",
      },
    };
  }

  async getById(id: string): Promise<RepositoryResult<ServiceRequestProps | null>> {
    if (this.unavailable) return this.fail();
    const item = this.store.get(id);
    return { ok: true, value: item ? structuredClone(item) : null };
  }

  async save(request: ServiceRequestProps): Promise<RepositoryResult<void>> {
    if (this.unavailable) return this.fail();
    this.store.set(request.id, structuredClone(request));
    return { ok: true, value: undefined };
  }

  async list(
    filter: RequestListFilter,
  ): Promise<RepositoryResult<ServiceRequestProps[]>> {
    if (this.unavailable) return this.fail();
    let items = [...this.store.values()];
    if (filter.status) {
      items = items.filter((i) => i.status === filter.status);
    }
    if (filter.requesterId) {
      items = items.filter((i) => i.requesterId === filter.requesterId);
    }
    if (filter.assignedAgentId) {
      items = items.filter((i) => i.assignedAgentId === filter.assignedAgentId);
    }
    if (filter.category) {
      items = items.filter((i) => i.category === filter.category);
    }
    return { ok: true, value: items.map((i) => structuredClone(i)) };
  }

  clear(): void {
    this.store.clear();
  }

  /** Demo intake. Writes before the first request is served. */
  seed(items: ServiceRequestProps[]): void {
    for (const item of items) {
      this.store.set(item.id, structuredClone(item));
    }
  }
}
