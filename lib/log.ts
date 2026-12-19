// Question log. One row per ask, written to Postgres (Neon via Vercel Storage).
//
// Env (server only, injected by the Vercel + Neon integration):
//   DATABASE_URL   pooled Postgres connection string
//
// If it is missing, logging is skipped and the site still works.
// The table is created on first write, so there is no migration to run.

import { readFileSync } from "node:fs";
import path from "node:path";
import { Pool } from "pg";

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
};

function connectionString(): string | undefined {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL;
}

let pool: Pool | null = null;
let ready: Promise<unknown> | null = null;

function getPool(url: string): Pool {
  pool ??= new Pool({
    connectionString: url,
    max: 3,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 5_000,
  });
  return pool;
}

// Runs db/schema.sql once per server instance. Every statement in it is
// idempotent, so repeat runs are harmless.
function ensureSchema(db: Pool): Promise<unknown> {
  ready ??= db
    .query(readFileSync(path.join(process.cwd(), "db/schema.sql"), "utf8"))
    .catch((err) => {
      ready = null;
      throw err;
    });
  return ready;
}

export async function logAsk(row: AskLog): Promise<boolean> {
  const url = connectionString();
  if (!url) return false;

  try {
    const db = getPool(url);
    // A schema hiccup (two cold starts racing) should not cost us the row.
    await ensureSchema(db).catch((err) => console.error("ask schema failed", err));
    await db.query(
      `insert into ask_ryan_questions
         (question, quip_id, quip_text, quip_category, matched_category,
          source, ask_round, session_id, country, referrer, user_agent)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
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
      ],
    );
    return true;
  } catch (err) {
    console.error("ask log failed", err);
    return false;
  }
}
