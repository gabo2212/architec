import { addInternalNote } from "@/src/application/use-cases/add-internal-note";
import { getApplicationDeps } from "@/src/infrastructure/composition";
import { actorFromHeaders } from "@/src/infrastructure/http/actor-from-headers";
import { jsonFromResult } from "@/src/infrastructure/http/map-result-to-response";

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  const actor = actorFromHeaders(request.headers);
  if (!actor) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  let body: { body?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const noteId = `NOTE-${crypto.randomUUID().slice(0, 8)}`;
  const { repo, auth } = getApplicationDeps();
  const result = await addInternalNote(
    repo,
    auth,
    actor,
    id,
    noteId,
    body.body ?? "",
    new Date().toISOString(),
  );
  return jsonFromResult(result);
}
