import type {
  IdempotencyRecord,
  IdempotencyStore,
} from "@/src/application/ports/idempotency-store";

export class InMemoryIdempotencyStore implements IdempotencyStore {
  private records = new Map<string, IdempotencyRecord<unknown>>();

  get<T>(key: string): IdempotencyRecord<T> | undefined {
    const found = this.records.get(key);
    return found as IdempotencyRecord<T> | undefined;
  }

  put<T>(record: IdempotencyRecord<T>): void {
    this.records.set(record.key, record as IdempotencyRecord<unknown>);
  }

  clear(): void {
    this.records.clear();
  }
}
