import { Suspense } from "react";
import { RequestDetailClient } from "./request-detail-client";

export default function RequestDetailPage() {
  return (
    <Suspense
      fallback={<p className="p-6 font-mono text-sm text-[#88aa88]">Loading ticket…</p>}
    >
      <RequestDetailClient />
    </Suspense>
  );
}
