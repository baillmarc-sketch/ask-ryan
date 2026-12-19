// Question log. Writes one row per ask to Supabase over its REST API.
// No SDK on purpose: it is a single insert.
//
// Env (server only):
//   SUPABASE_URL              e.g. https://xxxx.supabase.co
//   SUPABASE_PUBLISHABLE_KEY  the sb_publishable_... key (insert-only via RLS)
//
// If either is missing, logging is skipped and the site still works.

export type AskLog = {
  question: string;
  quip_id: string;
  quip_text: string;
  quip_category: string;
  matched_category: string | null;
  source: "typed" | "example";
  session_id: string | null;
  country: string | null;
  referrer: string | null;
  user_agent: string | null;
};

export function loggingEnabled(): boolean {
  return Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY,
  );
}

export async function logAsk(row: AskLog): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return false;

  try {
    const res = await fetch(`${url}/rest/v1/ask_ryan_questions`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      console.error("ask log failed", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("ask log failed", err);
    return false;
  }
}
