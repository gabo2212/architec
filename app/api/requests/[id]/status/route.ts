import { changeRequestStatus } from "@/src/application/use-cases/change-request-status";
import { getApplicationDeps } from "@/src/infrastructure/composition";
import { actorFromHeaders } from "@/src/infrastructure/http/actor-from-headers";
import { jsonFromResult } from "@/src/infrastructure/http/map-result-to-response";
import type { RequestStatus } from "@/src/domain/types";
import { REQUEST_STATUSES } from "@/src/domain/types";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const actor = actorFromHeaders(request.headers);
  if (!actor) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  let body: {
    new_status?: RequestStatus;
    idempotency_key?: string;
    actor_id?: string;
  };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!body.new_status || !REQUEST_STATUSES.includes(body.new_status)) {
    return Response.json({ error: "Invalid status" }, { status: 400 });
  }
  if (!body.idempotency_key) {
    return Response.json({ error: "idempotency_key required" }, { status: 400 });
  }
  const { repo, auth, idempotency } = getApplicationDeps();
  const result = await changeRequestStatus(repo, auth, idempotency, actor, {
    requestId: id,
    newStatus: body.new_status,
    idempotencyKey: body.idempotency_key,
    now: new Date().toISOString(),
  });
  return jsonFromResult(result);
}
