import { assignServiceRequest } from "@/src/application/use-cases/assign-service-request";
import { getApplicationDeps } from "@/src/infrastructure/composition";
import { actorFromHeaders } from "@/src/infrastructure/http/actor-from-headers";
import { jsonFromResult } from "@/src/infrastructure/http/map-result-to-response";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const actor = actorFromHeaders(request.headers);
  if (!actor) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  let body: { agent_id?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const agentId = body.agent_id ?? actor.id;
  const { repo, auth } = getApplicationDeps();
  const result = await assignServiceRequest(
    repo,
    auth,
    actor,
    id,
    agentId,
    new Date().toISOString(),
  );
  return jsonFromResult(result);
}
