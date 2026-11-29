export type InternalNote = {
  id: string;
  authorId: string;
  body: string;
  createdAt: string;
};

export function createInternalNote(
  id: string,
  authorId: string,
  body: string,
  createdAt: string,
): InternalNote {
  const trimmed = body.trim();
  if (!trimmed) {
    throw new Error("Internal note body cannot be empty");
  }
  return { id, authorId, body: trimmed, createdAt };
}
