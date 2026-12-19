-- Ask Ryan: question log (Postgres / Neon).
-- One row per question asked. The app runs this itself on first write
-- (see lib/log.ts), so there is no manual migration step. Kept here as the
-- source of truth. Additive changes only: every statement must be safe to
-- re-run.

create table if not exists ask_ryan_questions (
  id               bigint generated always as identity primary key,
  created_at       timestamptz not null default now(),
  question         text not null check (char_length(question) between 1 and 500),
  quip_id          text not null,
  quip_text        text not null,
  quip_category    text not null,
  matched_category text,
  source           text not null default 'typed' check (source in ('typed', 'example')),
  session_id       text,
  country          text,
  referrer         text,
  user_agent       text
);

-- How many times in a row the visitor had asked this same question (0 = first).
alter table ask_ryan_questions
  add column if not exists ask_round integer not null default 0;

create index if not exists ask_ryan_questions_created_at_idx
  on ask_ryan_questions (created_at desc);

-- Rollups for the SQL editor.
create or replace view ask_ryan_daily as
select
  date_trunc('day', created_at)::date as day,
  count(*)                            as questions,
  count(distinct session_id)          as visitors
from ask_ryan_questions
group by 1
order by 1 desc;

create or replace view ask_ryan_top_quips as
select quip_id, quip_text, count(*) as served
from ask_ryan_questions
group by 1, 2
order by served desc;
