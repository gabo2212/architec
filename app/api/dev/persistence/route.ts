import { getApplicationDeps } from "@/src/infrastructure/composition";

/** Dev-only toggle for demo: persistence unavailable */
export async function POST(request: Request) {
  const body = (await request.json()) as { unavailable?: boolean };
  const { repo } = getApplicationDeps();
  repo.setUnavailable(Boolean(body.unavailable));
  return Response.json({ unavailable: Boolean(body.unavailable) });
}
