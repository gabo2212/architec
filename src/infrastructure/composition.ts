import { InMemoryRequestRepository } from "./adapters/in-memory-request-repository";
import { StaticRoleAuthorizationAdapter } from "./adapters/static-role-authorization";
import { InMemoryIdempotencyStore } from "./adapters/in-memory-idempotency-store";
import { seedRecoveryQueue } from "./seed-requests";

export type ApplicationDeps = {
  repo: InMemoryRequestRepository;
  auth: StaticRoleAuthorizationAdapter;
  idempotency: InMemoryIdempotencyStore;
};

const globalForApp = globalThis as unknown as {
  __odysseyDeps?: ApplicationDeps;
};

export function getApplicationDeps(): ApplicationDeps {
  if (!globalForApp.__odysseyDeps) {
    const repo = new InMemoryRequestRepository();
    globalForApp.__odysseyDeps = {
      repo,
      auth: new StaticRoleAuthorizationAdapter(),
      idempotency: new InMemoryIdempotencyStore(),
    };
    seedRecoveryQueue(repo);
  }
  return globalForApp.__odysseyDeps;
}

export function resetApplicationDepsForTests(): ApplicationDeps {
  const deps: ApplicationDeps = {
    repo: new InMemoryRequestRepository(),
    auth: new StaticRoleAuthorizationAdapter(),
    idempotency: new InMemoryIdempotencyStore(),
  };
  globalForApp.__odysseyDeps = deps;
  return deps;
}
