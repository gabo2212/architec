import type { Result } from "@/src/application/result";

export function statusForError(code: string): number {
  switch (code) {
    case "VALIDATION":
      return 400;
    case "FORBIDDEN":
      return 403;
    case "NOT_FOUND":
      return 404;
    case "INVALID_TRANSITION":
    case "CONFLICT":
      return 409;
    case "PERSISTENCE":
      return 503;
    default:
      return 500;
  }
}

export function jsonFromResult<T>(result: Result<T>): Response {
  if (result.ok) {
    return Response.json(result.value, { status: 200 });
  }
  return Response.json(
    { error: result.error },
    { status: statusForError(result.error.code) },
  );
}
