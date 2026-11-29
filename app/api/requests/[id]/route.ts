import { getServiceRequest } from "@/src/application/use-cases/get-service-request";
import { getApplicationDeps } from "@/src/infrastructure/composition";
import { actorFromHeaders } from "@/src/infrastructure/http/actor-from-headers";
import { jsonFromResult } from "@/src/infrastructure/http/map-result-to-response";

type Params = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Params) {
  const actor = actorFromHeaders(request.headers);
  if (!actor) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const { repo, auth } = getApplicationDeps();
  const result = await getServiceRequest(repo, auth, actor, id);
  return jsonFromResult(result);
}
