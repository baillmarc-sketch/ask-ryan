// Question log. One row per ask, written to Neon Postgres over HTTPS.
//
// Env (server only, injected by the Vercel + Neon integration):
//   DATABASE_URL   Postgres connection string
//
// If it is missing, logging is skipped and the site still works.
// The table is created on first write, so there is no migration to run.
//
// Uses Neon's HTTP driver: no sockets or pools to manage, which suits
// serverless. It only talks to Neon, so local dev needs a Neon URL too.

import { readFileSync } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

export type AskLog = {
  question: string;
  quip_id: string;
  quip_text: string;
  quip_category: string;
  matched_category: string | null;
  source: "typed" | "example";
  ask_round: number;
  session_id: string | null;
  country: string | null;
  referrer: string | null;
  user_agent: string | null;
  ip: string | null;
  city: string | null;
  region: string | null;
  device: string | null;
  screen: string | null;
  timezone: string | null;
  language: string | null;
  persona: "ryan" | "randi";
};

type Sql = ReturnType<typeof neon<false, false>>;

function connectionString(): string | undefined {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL;
}

let ready: Promise<void> | null = null;

// Runs db/schema.sql once per server instance, one statement at a time (the
// HTTP driver takes a single statement per call). Every statement in the file
// is idempotent, so repeat runs are harmless. Do not put a semicolon inside a
// statement or a comment in that file.
function ensureSchema(sql: Sql): Promise<void> {
  ready ??= (async () => {
    const file = readFileSync(
      path.join(process.cwd(), "db/schema.sql"),
      "utf8",
    );
    const statements = file
      .replace(/^\s*--.*$/gm, "")
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean);
    for (const statement of statements) {
      await sql.query(statement);
    }
  })().catch((err) => {
    ready = null;
    throw err;
  });
  return ready;
}

export async function logAsk(row: AskLog): Promise<boolean> {
  const url = connectionString();
  if (!url) {
    console.warn("ask log skipped: DATABASE_URL is not set");
    return false;
  }

  try {
    const sql = neon(url);
    // A schema hiccup (two cold starts racing) should not cost us the row.
    await ensureSchema(sql).catch((err) =>
      console.error("ask schema failed", err),
    );
    await sql.query(
      `insert into ask_ryan_questions
         (question, quip_id, quip_text, quip_category, matched_category,
          source, ask_round, session_id, country, referrer, user_agent,
          ip, city, region, device, screen, timezone, language, persona)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11,
               $12, $13, $14, $15, $16, $17, $18, $19)`,
      [
        row.question,
        row.quip_id,
        row.quip_text,
        row.quip_category,
        row.matched_category,
        row.source,
        row.ask_round,
        row.session_id,
        row.country,
        row.referrer,
        row.user_agent,
        row.ip,
        row.city,
        row.region,
        row.device,
        row.screen,
        row.timezone,
        row.language,
        row.persona,
      ],
    );
    return true;
  } catch (err) {
    console.error("ask log failed", err);
    return false;
  }
}
