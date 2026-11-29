import { createServiceRequest } from "@/src/application/use-cases/create-service-request";
import { listServiceRequests } from "@/src/application/use-cases/list-service-requests";
import { getApplicationDeps } from "@/src/infrastructure/composition";
import { actorFromHeaders } from "@/src/infrastructure/http/actor-from-headers";
import { jsonFromResult } from "@/src/infrastructure/http/map-result-to-response";
import type { RequestCategory } from "@/src/domain/types";
import { REQUEST_CATEGORIES } from "@/src/domain/types";

export async function GET(request: Request) {
  const actor = actorFromHeaders(request.headers);
  if (!actor) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const url = new URL(request.url);
  const status = url.searchParams.get("status") ?? undefined;
  const category = url.searchParams.get("category") ?? undefined;
  const { repo, auth } = getApplicationDeps();
  const result = await listServiceRequests(repo, auth, actor, {
    status: status as never,
    category,
  });
  return jsonFromResult(result);
}

export async function POST(request: Request) {
  const actor = actorFromHeaders(request.headers);
  if (!actor) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  let body: {
    title?: string;
    description?: string;
    category?: RequestCategory;
  };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const category = body.category ?? "GENERAL_INQUIRY";
  if (!REQUEST_CATEGORIES.includes(category)) {
    return Response.json({ error: "Invalid category" }, { status: 400 });
  }
  const id = `REQ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const { repo, auth } = getApplicationDeps();
  const result = await createServiceRequest(repo, auth, actor, {
    id,
    title: body.title ?? "",
    description: body.description ?? "",
    category,
    now: new Date().toISOString(),
  });
  return jsonFromResult(result);
}
