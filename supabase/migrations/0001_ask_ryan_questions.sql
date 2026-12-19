-- Ask Ryan: question log.
-- One row per question asked. Insert-only from the site; read it in the
-- Supabase table editor (or with the service role).

create table if not exists public.ask_ryan_questions (
  id               bigint generated always as identity primary key,
  created_at       timestamptz not null default now(),
  question         text not null check (char_length(question) between 1 and 500),
  quip_id          text not null check (char_length(quip_id) <= 20),
  quip_text        text not null check (char_length(quip_text) <= 300),
  quip_category    text not null check (char_length(quip_category) <= 20),
  matched_category text check (char_length(matched_category) <= 20),
  source           text not null default 'typed' check (source in ('typed', 'example')),
  session_id       text check (char_length(session_id) <= 64),
  country          text check (char_length(country) <= 2),
  referrer         text check (char_length(referrer) <= 300),
  user_agent       text check (char_length(user_agent) <= 300)
);

comment on table public.ask_ryan_questions is
  'Ask Ryan question log. No IP addresses or account data are stored.';

create index if not exists ask_ryan_questions_created_at_idx
  on public.ask_ryan_questions (created_at desc);

-- Row level security: the site key may insert and nothing else.
-- No select/update/delete policy exists, so the public key cannot read the log.
alter table public.ask_ryan_questions enable row level security;

drop policy if exists "site can insert questions" on public.ask_ryan_questions;
create policy "site can insert questions"
  on public.ask_ryan_questions
  for insert
  to anon
  with check (true);

revoke all on public.ask_ryan_questions from anon, authenticated;
grant insert on public.ask_ryan_questions to anon;

-- Handy rollups for the table editor / SQL editor.
create or replace view public.ask_ryan_daily
  with (security_invoker = true) as
select
  date_trunc('day', created_at)::date as day,
  count(*)                            as questions,
  count(distinct session_id)          as visitors
from public.ask_ryan_questions
group by 1
order by 1 desc;

create or replace view public.ask_ryan_top_quips
  with (security_invoker = true) as
select quip_id, quip_text, count(*) as served
from public.ask_ryan_questions
group by 1, 2
order by served desc;

revoke all on public.ask_ryan_daily, public.ask_ryan_top_quips from anon, authenticated;
