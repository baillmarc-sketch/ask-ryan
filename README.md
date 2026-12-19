# Ask Ryan

Parody advice site. Ask a question, Ryan answers. 250 canned husband-isms, magic 8 ball style. Every question is logged.

Full spec and handoff: [docs/PRD.md](docs/PRD.md)

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run check:quips  # count, dupes, length
```

Works with no env vars (answers still served, nothing logged).

## Logging

1. Run `supabase/migrations/0001_ask_ryan_questions.sql` on a Supabase project.
2. Set on Vercel (and in `.env.local` for local dev):

```
SUPABASE_URL=https://<ref>.supabase.co
SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

The key can insert only. Read the log in the Supabase table editor: `ask_ryan_questions`.

## Editing quips

`lib/quips.ts`. Append only. Ids are `category-NN` and are stored in the log.
