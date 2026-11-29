import type { DomainErrorCode } from "@/src/domain/errors";

export type AppError = {
  code: DomainErrorCode;
  message: string;
};

export type Result<T> = { ok: true; value: T } | { ok: false; error: AppError };

export function ok<T>(value: T): Result<T> {
  return { ok: true, value };
}

export function err(code: DomainErrorCode, message: string): Result<never> {
  return { ok: false, error: { code, message } };
}

export function fromDomainError(e: {
  code: DomainErrorCode;
  message: string;
}): Result<never> {
  return err(e.code, e.message);
}
