# Ask Ryan — PRD + Build Scheme

Status: v1 built. This doc is the handoff. Read top to bottom once, then work from section 9.

## 1. One-liner

A parody advice site. You ask a question, Ryan answers. Ryan is a husband. His answers are 302 canned husband-isms served magic 8 ball style. Every question gets logged.

Reference: trustyourwife.com (advice site for husbands, answer is always "ask your wife"), plus its sibling askyourbrother.com. Ask Ryan is the evil twin: the angel site tells you to check with your wife, Ryan is the devil on your shoulder telling you to do it anyway.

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

**Design brief: the devil to trustyourwife.com's angel.** Same bones as the angel site so the pairing reads instantly: top bar with logo + tagline, eyebrow, big two-line headline with one highlighted serif word, a soft rounded card, bold sans UI, serif answers in a tinted box, outline pill buttons, example cards. Everything else is inverted.

| Angel (trustyourwife) | Devil (Ask Ryan) |
|---|---|
| Cream page, white card | Char black page, ember glow, dark card |
| Sage green | Hellfire red `#E8291C`, ember orange `#FF7A3D` |
| Heart icon | Heart with horns (`components/DevilHeart.tsx`) |
| "Wisdom available" | "Bad ideas available" |
| "Get advice" | "Ask Ryan" |
| "A suspiciously high success rate" | "A suspiciously low success rate" |
| "Your official advice" | "Your unofficial advice" |
| "Ask your wife" | "Do it. Ask forgiveness later." |
| "Love, listen, repeat." | "Ask, ignore, repeat." |

Fonts: Inter (UI), Source Serif 4 (answers, the highlighted headline word). Colors live as CSS variables at the top of `app/globals.css`.

Top to bottom:
1. Top bar: horned-heart logo "Ask Ryan" (on phones: eyebrow, two-line headline with Ryan beside it, full-width lede) + "The advice you shouldn't take."
2. Hero: eyebrow "Bad advice, from a husband", headline "Have you asked *Ryan?*", intro, and illustrated Ryan (SVG): bald, beard, newsie cap, tinted shades, pink stripes, red horns poking out from behind the cap, hellfire tile background.
3. Card: "What's on your mind?", 500 char box with the counter inside it, full-width red "Ask Ryan" button. Enter submits, Shift+Enter is a newline.
4. On ask, Ryan's head wobbles for ~1.4s while he says **"Computa, what should I do?"**, then the answer reveals.
5. Answer: "Your unofficial advice", the question echoed, then a tinted box with a serif **headline** and a smaller **kicker** line (same two-part shape as the reference). Actions: Copy advice / Another opinion / Ask another question.
6. "Try a question" example cards. Tapping one fills the box and asks.
7. Footer: disclaimer + plain notice that questions are saved.

### Escalation ("Another opinion")

Asking the same question again escalates, like the reference. Ryan stops answering the question and starts answering you.

| Ask # | Round | What he does |
|---|---|---|
| 1 | 0 | Normal answer |
| 2 | 1 | Another on-topic answer |
| 3 to 4 | 2 to 3 | Tier 1, amused: "You again?" |
| 5 to 6 | 4 to 5 | Tier 2, mock-official: "You've been upgraded to Premium Ryan. Same Ryan. He's had a beer." |
| 7+ | 6+ | Tier 3, done with you: "FINAL NOTICE. Do it. Ask forgiveness later." |

- The browser remembers how many times each question has been asked (case and spacing ignored) in localStorage key `ask-ryan-memory` and sends that as `round`. It survives refreshes and return visits, and asking other questions in between does not reset it. Last 200 questions and last 30 quip ids are kept. Per browser, not per person.
- 24 lines in the `again` category, three tiers of 8, in order. Tier size is `AGAIN_TIER_SIZE` in `lib/quips.ts`.
- Gaming questions never escalate. They stay a yes forever.

### States
| State | What shows |
|---|---|
| Idle | Form, chips |
| Empty submit | Inline error, focus back to box |
| Thinking | Head wobble, "Computa, what should I do?" flickers in the answer box |
| Answered | Answer card, scrolls into view |
| API down / offline | Still answers (picked in the browser). Not logged. |
| Throttled (429) | "Easy, tiger. Ryan does one bad idea at a time. Give him a minute." |

## 5. The quips

**Starter questions:** the empty box rotates a starter question every 5 seconds (`SUGGESTIONS` and `ROTATE_MS` in `components/AskRyan.tsx`). Hitting Ask with an empty box asks the one showing, logged as `source = example`.

**UI review pass (applied):** on phones the text box is two lines tall so the Ask button stays above the fold. Hover styles only apply on devices with a real pointer. A mini Ryan sits in the answer header so the thinking wobble is visible after the page scrolls. The counter sits under the box and becomes a "No question? Just hit Ask." hint when the box is empty. The echoed question is clamped to three lines. The first answer action is emphasized and reads "Share advice" on phones, where it opens the native share sheet (falls back to clipboard copy). Horns are ember orange so they read at small sizes. `--ash-dim` was lightened to pass contrast for the fine print and the footer notice.

**Randi mode (`/randi`):** a second persona on the same site. "Have you asked Randi?" in cow print and Chick-fil-A red. She never answers the question: every reply starts in the middle of a story. She works at Chick-fil-A and sings in every choir that will have her, and she has exactly three subjects: singing at different places and choirs, the biscuit lady she loves, and complaints about customers and her other coworkers. Plain words only, no music terms. Every story ends with her catch phrase, "That's about it." (`closer` in `lib/personas.ts`, also in the copied text). From the third ask of the same question she half-notices ("Wait, did you ask me something?") and carries on. No gaming rule, no swearing, affectionate. The mascot is a cow in a choir robe, deliberately not a portrait of anyone. Pieces: copy in `lib/personas.ts` (both personas), stories and picker in `lib/randi.ts` (ids `randi-NN`, append only), look in the `.theme-randi` block of `app/globals.css`, page in `app/randi/page.tsx`, shared shell in `components/SiteShell.tsx`, share image from `scripts/make-randi-share.js`. The client sends `persona: "randi"` to `/api/ask` and rows are logged with `persona = 'randi'`. Each footer links to the other persona. Not affiliated with Chick-fil-A, and the footer says so.

**House rule:** every request comes with "Computa, what should I do?". Ryan says it before every answer, it stays on the answer card, and it is in the copied text. One constant: `COMPUTA` in `components/AskRyan.tsx`.

- 302 core + 21 gaming + 24 escalation (347 total), in `lib/quips.ts`. Each is `"Headline|Kicker"`. The kicker is optional. Check with `npm run check:quips` (count, dupes, length).
- Max length 100 chars for headline + kicker combined. Longest today is 92. Keep headlines short enough to sit on two lines on a phone.
- Voice: the devil on your shoulder. Enabling, bro-y, and witty in a deadpan, mock-pompous way, like a comedian's one-liners (Steve Martin is the north star: absurd self-importance, said with a straight face). Swearing is welcome, f-bombs included, in roughly one line in twelve so it lands instead of numbing. No slurs, nothing sexual, no "ball and chain" stuff. He can roast the asker, but it stays affectionate. It is "bruh", never "bro", and the site sets every "bruh" in italics automatically. Original jokes only. Never lift a real comedian's line.

| Category | Count | Flavor |
|---|---|---|
| yes | 28 | Agrees fast, wants credit |
| no | 28 | Declines with love |
| maybe | 32 | Wasn't listening / won't commit |
| stall | 28 | "I'll do it this weekend" |
| food | 28 | "I don't care. Not there, though." |
| money | 26 | Buying logic |
| lost | 25 | "It's wherever you left it." |
| right | 29 | Arguments, listening, directions |
| chores | 26 | Trash, dishwasher, thermostat |
| hat | 16 | Cap, bald, beard, shades |
| wild | 16 | Deflections |
| bro | 20 | Pure sass ("Skill issue.") |
| gaming | 21 | Always yes. Not part of the 302. See hard rule below. |
| again | 24 | Escalation, three tiers. Not part of the 302. |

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
| Styling | One plain CSS file, CSS variables for the palette | One page. No Tailwind needed. |
| Fonts | Inter + Source Serif 4 via `next/font` | Mirrors the angel site's sans + serif pairing, self-hosted at build |
| API | `POST /api/ask` (Node runtime) | Picks the quip and logs in one call |
| Database | Neon Postgres via Vercel Storage, `@neondatabase/serverless` HTTP driver (no TCP pool, one statement per call) | Lives inside Vercel, free tier, env var injected automatically |
| Hosting | Vercel, team `Stint` | Asked for |

Runtime deps: `next`, `react`, `react-dom`, `@neondatabase/serverless`. That's it.

```
app/
  layout.tsx          fonts, metadata
  page.tsx            top bar, footer
  globals.css         all styles
  icon.svg            favicon (horned heart), plus favicon.ico and apple-icon.png (Ryan, 180px)
  opengraph-image.png share card for iMessage / socials (1200x630), twitter-image.png is the same file
                      regenerate all of these with scripts/make-share-assets.js against a running local server
  api/ask/route.ts    validate -> pick -> respond -> log (after response)
components/
  AskRyan.tsx         client: form, states, answer card, chips
  RyanIllustration.tsx  the SVG
  DevilHeart.tsx      horned heart icon
lib/
  quips.ts            the 302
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
{ "question": "Where are my keys?", "source": "typed", "round": 0, "sessionId": "uuid", "avoid": ["lost-04"] }
```
- `question` required, 1 to 500 chars after trim.
- `source` is `typed` or `example`.
- `round` is how many times this browser has asked this question before. 0 = first. Clamped to 0..50.
- `sessionId` anonymous random id from localStorage. Optional.
- `avoid` recent quip ids. Optional.

Response `200`
```json
{ "id": "lost-04", "title": "Top drawer.", "sub": "No. The other top drawer." }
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
| ask_round | integer | 0 = first ask of that question. Higher = they kept pushing. |
| session_id | text null | Anonymous browser id |
| country | text null | 2 letter code from Vercel's geo header |
| referrer | text null | |
| user_agent | text null | |
| ip | text null | Visitor IP address (from Vercel's `x-real-ip`) |
| city | text null | From Vercel's geo header. Approximate, and wrong on cellular or VPN fairly often |
| region | text null | State / region code |
| device | text null | Readable summary parsed from the user agent, e.g. `iPhone, iOS 18.1, Safari` |
| screen | text null | `393x852@3` (width x height @ pixel ratio), sent by the browser. Hints at the phone model, which iPhones do not report |
| timezone | text null | e.g. `America/New_York`, sent by the browser |
| language | text null | First entry of `Accept-Language` |
| persona | text | `ryan` (default) or `randi` |

- Index on `created_at desc`.
- The connection string is server only. The browser never touches the database, it only calls `/api/ask`.
- Views: `ask_ryan_daily` (questions + visitors per day), `ask_ryan_top_quips` (most served), `ask_ryan_visitors` (one row per browser with IP, location, device).
- **Identifying who asked:** `session_id` is the most reliable handle (one per browser). IP, city, device and screen narrow it down but do not name anyone. The footer tells visitors this is collected. IP addresses are personal data under GDPR and similar laws, so keep the footer notice if this is ever shared beyond friends.
- **Not stored:** names, emails, cookies.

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
| People typing private stuff | Footer says questions, IP, rough location and device are saved. |
| Ryan's likeness | Illustration only. The repo is public, so the source photos are deliberately not committed. Get Ryan's OK before using a photo or his full name anywhere public. |
| Free tier limits | Neon free scales to zero when idle and wakes on the next write (first log after a quiet spell is slower, the answer is not). If logging ever fails the site keeps answering; check Vercel runtime logs for `ask log failed`. |
| Quip edits breaking history | Append only. `quip_text` is snapshotted per row as a backstop. |

## 9. Status + what's next

**Done**
- [x] Site, all states, mobile + desktop
- [x] 302 quips + topic routing + no-repeat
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
2. ~~OG share image~~ Done: `app/opengraph-image.png`.
3. Share button using the Web Share API on mobile (copy stays as fallback).
4. `/log` page behind a password for reading questions without opening the SQL editor.
5. Vercel Firewall rate limit on `/api/ask`.
6. ~~Custom domain~~ Done: https://www.haveyouaskedryan.com (apex redirects to www). `SITE` in `app/layout.tsx` drives canonical and share URLs.
7. Stretch: "Ryan's greatest hits" page from `ask_ryan_top_quips`.

## 10. Acceptance (v1)

- Ask a question, get an answer in about a second, on phone and desktop.
- 302 unique core quips. `npm run check:quips` passes.
- Asking the same question 7 times walks through all three escalation tiers.
- A PS5 / Xbox / GTA question is a yes on every ask, including repeats.
- Each ask creates one row with question, quip, timestamp.
- Site still answers with the database down.
- No database credentials reach the browser.
- No console errors. No horizontal scroll at 390px.
