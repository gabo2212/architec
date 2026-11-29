export type IdempotencyRecord<T> = {
  key: string;
  fingerprint: string;
  result: T;
  createdAt: string;
};

export interface IdempotencyStore {
  get<T>(key: string): IdempotencyRecord<T> | undefined;
  put<T>(record: IdempotencyRecord<T>): void;
}
