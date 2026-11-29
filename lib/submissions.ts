export const databaseConnected = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);
export type ReaderRecord = { name: string; email: string; consent: boolean };
export type MessageRecord = { name: string; email: string; message: string };
export async function recordSubmission(
  kind: "dispatch" | "message",
  values: ReaderRecord | MessageRecord,
): Promise<"demo" | "connected"> {
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ||
    values.email.length > 254
  )
    throw new Error("Enter a valid email address.");
  if (kind === "dispatch" && !(values as ReaderRecord).consent)
    throw new Error("Please confirm that you want reader updates.");
  if (
    kind === "message" &&
    (values.name.length < 2 || (values as MessageRecord).message.length < 20)
  )
    throw new Error("Add your name and a message of at least 20 characters.");
  if (!databaseConnected) {
    const key = `adrian-vale-${kind}-demo`;
    let existing: unknown[] = [];
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(data)) existing = data;
    } catch {}
    localStorage.setItem(
      key,
      JSON.stringify([
        ...existing.slice(-49),
        { ...values, created_at: new Date().toISOString() },
      ]),
    );
    return "demo";
  }
  const { createClient } = await import("@supabase/supabase-js");
  const client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  const query =
    kind === "dispatch"
      ? client.from("vale_dispatches").insert(values as ReaderRecord)
      : client.from("vale_messages").insert(values as MessageRecord);
  const { error } = await query;
  if (error && !(kind === "dispatch" && error.code === "23505"))
    throw new Error("The record could not be saved. Please try again shortly.");
  return "connected";
}
