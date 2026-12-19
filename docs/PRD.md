# Ask Ryan — PRD + Build Scheme

Status: v1 built. This doc is the handoff. Read top to bottom once, then work from section 9.

## 1. One-liner

A parody advice site. You ask a question, Ryan answers. Ryan is a husband. His answers are 250 canned husband-isms served magic 8 ball style. Every question gets logged.

Reference: trustyourwife.com (advice site for husbands, answer is always "ask your wife"). Ask Ryan is the flip: the husband answers, confidently, and only sometimes to the question asked.

## 2. Goals / non-goals

**Goals**
- Funny in one tap. Zero learning curve.
- Feels like Ryan specifically (cap, beard, bald), not a generic husband.
- Every question logged to a database so we can read them later.
- Short shareable URL on Vercel.
- Cheap to run. Free tier everything.

**Non-goals (v1)**
- No AI-generated answers. Canned only. Randomness is the joke.
- No accounts, no comments, no user content shown publicly.
- No admin UI. Read the log in the Neon SQL editor (Vercel > Storage).

## 3. Who it's for

- People who know Ryan (the main audience, sent the link in a group chat).
- Strangers who land on it and get the bit in five seconds.

## 4. Experience

Single page. Newspaper advice column look ("Late Edition"), a nod to the newsie cap.

Top to bottom:
1. Masthead: "Ask Ryan" + tagline "The answer you were going to get anyway."
2. Illustrated Ryan (SVG): bald, beard, newsie cap, tinted shades, pink striped shirt, green tile background.
3. Headline "Have you asked Ryan?" + short intro.
4. Question box. 500 char cap, live counter, "Ryan is available" status. Enter submits, Shift+Enter is a newline.
5. Button "Ask Ryan". Ryan's head wobbles for ~1.4s (the 8 ball shake) while he says **"Computa, what should I do?"**, then the answer card reveals.
6. Answer card: the question echoed back, Ryan's "Computa, what should I do?" line, the quip in big type, three actions: Copy answer / Ask again / New question.
7. "Try a question" chips. Tapping one fills the box and asks.
8. Footer: disclaimer + plain notice that questions are saved.

Mirrors the reference site's structure (question box, counter, answer panel with copy + ask another, example chips, cheeky disclaimer). Look, copy and illustration are original.

### States
| State | What shows |
|---|---|
| Idle | Form, chips |
| Empty submit | Inline error, focus back to box |
| Thinking | Head wobble, "Computa, what should I do?" |
| Answered | Answer card, scrolls into view |
| API down / offline | Still answers (picked in the browser). Not logged. |
| Throttled (429) | "Easy. Ryan needs a minute." |

## 5. The quips

**House rule:** every request comes with "Computa, what should I do?". Ryan says it before every answer, it stays on the answer card, and it is in the copied text. One constant: `COMPUTA` in `components/AskRyan.tsx`.

- 250 general + 15 gaming (265 total), in `lib/quips.ts`. Check with `npm run check:quips` (count, dupes, length).
- Max length 90 chars. Longest today is 72.
- Voice: dry, sassy, a little bro-y. Short sentences. A touch vulgar: shit, damn, hell, ass are fine, used in maybe one line in six. No f-bombs, no slurs, nothing sexual, no "ball and chain" stuff. He can roast the asker a little, but it stays affectionate.

| Category | Count | Flavor |
|---|---|---|
| yes | 25 | Agrees fast, wants credit |
| no | 25 | Declines with love |
| maybe | 30 | Wasn't listening / won't commit |
| stall | 25 | "I'll do it this weekend" |
| food | 25 | "I don't care. Not there, though." |
| money | 20 | Buying logic |
| lost | 20 | "It's wherever you left it." |
| right | 25 | Arguments, listening, directions |
| chores | 20 | Trash, dishwasher, thermostat |
| hat | 10 | Cap, bald, beard, shades |
| wild | 10 | Deflections |
| bro | 15 | Pure sass ("Skill issue.") |
| gaming | 15 | Always yes. Not part of the 250. See hard rule below. |

**Selection logic** (`lib/pick.ts`)
- Keyword regex maps a question to a topic (first match wins).
- Topic matched: 70% from that topic, 30% from the general pool (yes / no / maybe / wild / bro).
- No match: 80% general pool, 20% anything.
- The browser sends the last 30 quip ids it saw. Server avoids those, so no quick repeats.

**Hard rule: gaming is always a yes.** Any question that mentions a PlayStation, an Xbox or GTA gets a `gaming` answer 100% of the time. No dice roll, checked before every other topic. Matching lives in `isGamingQuestion()` in `lib/pick.ts` and tolerates spacing, punctuation, no-space run-ons and common typos (`PS 5`, `p.s.5`, `ps5pro`, `x-box`, `play station`, `G.T.A. 6`, `grand theft auto`). Every `gaming` quip must read as a clear yes. Don't add jokes that could read as a no. Verified with 600+ asks across 41 phrasings: zero misses, zero false positives.

**Quip ids** are `category-NN` (e.g. `lost-04`) and are written to the log. Append only. Never reorder or delete, or old log rows point at the wrong joke.

**Assumptions to confirm with someone who knows Ryan**
- Shades in the illustration come from the cap photo. He wears clear round glasses in the other one.
- Real Ryan-isms beat generic ones. Swap in 20 to 30 actual catchphrases (see backlog).

## 6. Architecture

| Piece | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router), TypeScript | Native on Vercel |
| Styling | One plain CSS file | One page. No Tailwind needed. |
| Fonts | Playfair Display, Newsreader, IBM Plex Mono via `next/font` | Newspaper feel, self-hosted at build |
| API | `POST /api/ask` (Node runtime) | Picks the quip and logs in one call |
| Database | Neon Postgres via Vercel Storage, `pg` driver | Lives inside Vercel, free tier, env var injected automatically |
| Hosting | Vercel, team `Stint` | Asked for |

Runtime deps: `next`, `react`, `react-dom`, `pg`. That's it.

```
app/
  layout.tsx          fonts, metadata
  page.tsx            masthead, footer
  globals.css         all styles
  icon.svg            favicon
  api/ask/route.ts    validate -> pick -> respond -> log (after response)
components/
  AskRyan.tsx         client: form, states, answer card, chips
  RyanIllustration.tsx  the SVG
lib/
  quips.ts            the 250
  pick.ts             routing + random selection
  log.ts              Postgres insert, creates the table on first write
db/
  schema.sql          table + views (idempotent, run by the app)
scripts/check-quips.mjs
```

### API contract

`POST /api/ask`

Request
```json
{ "question": "Where are my keys?", "source": "typed", "sessionId": "uuid", "avoid": ["lost-04"] }
```
- `question` required, 1 to 500 chars after trim.
- `source` is `typed` or `example`.
- `sessionId` anonymous random id from localStorage. Optional.
- `avoid` recent quip ids. Optional.

Response `200`
```json
{ "id": "lost-04", "text": "Top drawer. No. The other top drawer." }
```
Errors: `400` (empty / too long / bad JSON), `429` (throttled). Body is `{ "error": "..." }`.

Logging runs in `after()` so a slow database never delays the answer. If the env vars are missing, logging is skipped and the site still works.

## 7. Data scheme

Table `ask_ryan_questions`. Defined in `db/schema.sql`. The app runs that file on its first write per server instance, so there is no migration step. Keep every statement re-runnable (`if not exists`, `create or replace`).

| Column | Type | Notes |
|---|---|---|
| id | bigint identity PK | |
| created_at | timestamptz | default now() |
| question | text | 1 to 500 chars |
| quip_id | text | e.g. `lost-04` |
| quip_text | text | Snapshot of what was served |
| quip_category | text | Category of the served quip |
| matched_category | text null | What the keyword router matched, if anything |
| source | text | `typed` or `example` |
| session_id | text null | Anonymous browser id |
| country | text null | 2 letter code from Vercel's geo header |
| referrer | text null | |
| user_agent | text null | |

- Index on `created_at desc`.
- The connection string is server only. The browser never touches the database, it only calls `/api/ask`.
- Views: `ask_ryan_daily` (questions + visitors per day), `ask_ryan_top_quips` (most served).
- **Not stored:** IP address, names, emails, cookies.

Env var (Vercel project, server only, injected by the Neon integration):
```
DATABASE_URL=
```
`POSTGRES_URL` is read as a fallback.

Useful queries
```sql
-- latest questions
select created_at, question, quip_text from ask_ryan_questions order by created_at desc limit 100;
-- what people ask about
select coalesce(matched_category, 'none') as topic, count(*) from ask_ryan_questions group by 1 order by 2 desc;
```

## 8. Risk + guardrails

| Risk | Handling |
|---|---|
| Log spam / bots | 500 char cap, per-instance throttle (20 / min per session). Weak across instances. Add a Vercel Firewall rate limit rule on `/api/ask` if it gets hit. |
| People typing private stuff | Footer says questions are saved. No IPs stored. |
| Ryan's likeness | Illustration only. The repo is public, so the source photos are deliberately not committed. Get Ryan's OK before using a photo or his full name anywhere public. |
| Free tier limits | Neon free scales to zero when idle and wakes on the next write (first log after a quiet spell is slower, the answer is not). If logging ever fails the site keeps answering; check Vercel runtime logs for `ask log failed`. |
| Quip edits breaking history | Append only. `quip_text` is snapshotted per row as a backstop. |

## 9. Status + what's next

**Done**
- [x] Site, all states, mobile + desktop
- [x] 250 quips + topic routing + no-repeat
- [x] `/api/ask` with validation, throttle, logging hook
- [x] DB schema + self-creating table
- [x] Local build + browser check
- [x] Logging verified end to end against local Postgres 16

**Open (see the chat handoff for current state)**
- [ ] Vercel project created from the repo (needs the account owner; the connector can't create projects)
- [ ] Neon database added under Storage and connected to the project
- [ ] Redeploy, ask one question, confirm a row in `ask_ryan_questions`

**Backlog, in order**
1. Real Ryan-isms. Collect 20 to 30 actual catchphrases, append to `lib/quips.ts`.
2. OG share image (`app/opengraph-image.tsx`): illustration + "Have you asked Ryan?" so the link looks good in a group chat.
3. Share button using the Web Share API on mobile (copy stays as fallback).
4. `/log` page behind a password for reading questions without opening the SQL editor.
5. Vercel Firewall rate limit on `/api/ask`.
6. Custom domain (askryan.something). `ask-ryan.vercel.app` until then.
7. Stretch: "Ryan's greatest hits" page from `ask_ryan_top_quips`.

## 10. Acceptance (v1)

- Ask a question, get an answer in about a second, on phone and desktop.
- 250 unique quips. `npm run check:quips` passes.
- Each ask creates one row with question, quip, timestamp.
- Site still answers with the database down.
- No database credentials reach the browser.
- No console errors. No horizontal scroll at 390px.
