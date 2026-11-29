"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CrtShell } from "@/components/CrtShell";
import { useApiFetch } from "@/lib/session";
import { CATEGORY_HELP, CATEGORY_LABELS } from "@/lib/categories";
import { REQUEST_CATEGORIES, type RequestCategory } from "@/src/domain/types";

export default function NewRequestPage() {
  const apiFetch = useApiFetch();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<RequestCategory>("KEY_CONTAINMENT");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await apiFetch("/api/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, category }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(
        res.status === 503
          ? "Persistence is offline (503). The ticket was not saved."
          : (data.error?.message ?? "Create failed"),
      );
      return;
    }
    router.push(`/requests/${data.id}`);
  }

  return (
    <CrtShell>
      <section className="panel w-full max-w-4xl">
        <h1 className="kicker">New request</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Title and description are required. The desk rejects an empty file even if the
          form is bypassed.
        </p>
        <form className="mt-4 space-y-4" onSubmit={submit}>
          <label className="block text-sm" htmlFor="title">
            Title
            <input
              id="title"
              className="field mt-1"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>
          <label className="block text-sm" htmlFor="description">
            Description
            <textarea
              id="description"
              className="field mt-1"
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </label>
          <label className="block text-sm" htmlFor="category">
            Category
            <select
              id="category"
              className="field mt-1"
              value={category}
              onChange={(e) => setCategory(e.target.value as RequestCategory)}
            >
              {REQUEST_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {CATEGORY_LABELS[item]}
                </option>
              ))}
            </select>
          </label>
          <p className="text-sm text-[var(--muted)]">{CATEGORY_HELP[category]}</p>
          {error && <p className="alert">{error}</p>}
          <button type="submit" className="btn">
            File the request
          </button>
        </form>
      </section>
    </CrtShell>
  );
}
