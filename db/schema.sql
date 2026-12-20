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

-- Who asked: network and device details, so repeat askers can be told apart.
alter table ask_ryan_questions add column if not exists ip text;
alter table ask_ryan_questions add column if not exists city text;
alter table ask_ryan_questions add column if not exists region text;
alter table ask_ryan_questions add column if not exists device text;
alter table ask_ryan_questions add column if not exists screen text;
alter table ask_ryan_questions add column if not exists timezone text;
alter table ask_ryan_questions add column if not exists language text;

-- Which side of the site was asked: ryan (default) or randi (the /randi page).
alter table ask_ryan_questions add column if not exists persona text not null default 'ryan';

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

-- One row per visitor (browser), newest first. Start here to see who is asking.
create or replace view ask_ryan_visitors as
select
  coalesce(session_id, ip, 'unknown') as visitor,
  count(*)                            as questions,
  min(created_at)                     as first_seen,
  max(created_at)                     as last_seen,
  max(ip)                             as ip,
  max(city)                           as city,
  max(region)                         as region,
  max(country)                        as country,
  max(device)                         as device,
  max(screen)                         as screen,
  max(timezone)                       as timezone
from ask_ryan_questions
group by 1
order by last_seen desc;
