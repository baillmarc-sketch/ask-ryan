# Ask Ryan

Parody advice site. Ask a question, Ryan answers. 302 canned husband-isms, magic 8 ball style. Every question is logged.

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

Postgres (Neon via Vercel Storage). Set `DATABASE_URL` and that's it. The app creates the `ask_ryan_questions` table on its first write. Writes go over HTTPS with `@neondatabase/serverless`.

- Vercel: Storage tab > Create Database > Neon > connect to this project. `DATABASE_URL` is injected. Redeploy.
- Local: put `DATABASE_URL=postgres://...` in `.env.local`.

Read the log in the Neon SQL editor:

```sql
select created_at, question, quip_text from ask_ryan_questions order by created_at desc limit 100;
```

## Editing quips

`lib/quips.ts`. Append only. Ids are `category-NN` and are stored in the log.

## Randi mode

`/randi` is the same site in cow print and red. Randi never answers: she is always mid-story about singing, the biscuit lady, or somebody at work. Stories are in `lib/randi.ts`, copy for both personas in `lib/personas.ts`.
