-- Inspire Circle: database, security rules and storage. Paste into Supabase > SQL Editor and run once.

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 120),
  format text not null check (format in ('E-session','Awards')),
  event_date date,
  event_time text check (event_time is null or char_length(event_time) <= 40),
  description text check (description is null or char_length(description) <= 1000),
  register_url text check (register_url is null or (register_url ~* '^https://[^[:space:]]+$' and char_length(register_url) <= 500)),
  published boolean not null default true,
  created_at timestamptz not null default now()
);
create table public.owners (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.events enable row level security;
alter table public.owners enable row level security;
revoke all on public.owners from anon, authenticated;
revoke all on public.events from anon, authenticated;
grant select on public.events to anon, authenticated;
grant insert, update, delete on public.events to authenticated;
create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.owners o where o.user_id = auth.uid())
     and coalesce(auth.jwt() ->> 'aal', '') = 'aal2';
$$;
revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to anon, authenticated;
create policy "public reads published" on public.events for select to anon, authenticated using (published = true);
create policy "owner reads all" on public.events for select to authenticated using (public.is_owner());
create policy "owner inserts" on public.events for insert to authenticated with check (public.is_owner());
create policy "owner updates" on public.events for update to authenticated using (public.is_owner()) with check (public.is_owner());
create policy "owner deletes" on public.events for delete to authenticated using (public.is_owner());

create table public.episodes (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 120),
  description text check (description is null or char_length(description) <= 600),
  video_url text check (video_url is null or (char_length(video_url) <= 300 and video_url ~* '^https://(www\.youtube\.com/watch\?v=[A-Za-z0-9_-]{11}|youtu\.be/[A-Za-z0-9_-]{11}|vimeo\.com/[0-9]+)([?&#][^[:space:]]*)?$')),
  video_path text check (video_path is null or video_path ~ '^[0-9a-f-]{36}\.(mp4|webm)$'),
  podcast_url text not null check (char_length(podcast_url) <= 500 and podcast_url ~* '^https://[^[:space:]]+$'),
  published boolean not null default true,
  created_at timestamptz not null default now(),
  check (video_url is not null or video_path is not null)
);
alter table public.episodes enable row level security;
create policy ep_read on public.episodes for select to anon, authenticated using (published);
create policy ep_owner_read on public.episodes for select to authenticated using (public.is_owner());
create policy ep_ins on public.episodes for insert to authenticated with check (public.is_owner());
create policy ep_upd on public.episodes for update to authenticated using (public.is_owner()) with check (public.is_owner());
create policy ep_del on public.episodes for delete to authenticated using (public.is_owner());
revoke all on public.episodes from anon, authenticated;
grant select on public.episodes to anon;
grant select, insert, update, delete on public.episodes to authenticated;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('podcast-previews','podcast-previews',true,52428800,array['video/mp4','video/webm']) on conflict (id) do update set public=true, file_size_limit=52428800, allowed_mime_types=array['video/mp4','video/webm'];
create policy pp_ins on storage.objects for insert to authenticated with check (bucket_id='podcast-previews' and public.is_owner());
create policy pp_upd on storage.objects for update to authenticated using (bucket_id='podcast-previews' and public.is_owner());
create policy pp_del on storage.objects for delete to authenticated using (bucket_id='podcast-previews' and public.is_owner());
create policy pp_sel on storage.objects for select to authenticated using (bucket_id='podcast-previews' and public.is_owner());

-- Editable site text (headlines, format cards, Delhi block, footer line, Join button and link)
create table public.site_content (
  key text primary key check (key ~ '^[a-z0-9_]{1,40}$'),
  value text not null check (char_length(value) between 1 and 600),
  updated_at timestamptz not null default now(),
  check (key <> 'join_url' or value ~* '^https://[^[:space:]]+$')
);
alter table public.site_content enable row level security;
revoke all on public.site_content from anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;
create policy sc_read on public.site_content for select to anon, authenticated using (true);
create policy sc_ins on public.site_content for insert to authenticated with check (public.is_owner());
create policy sc_upd on public.site_content for update to authenticated using (public.is_owner()) with check (public.is_owner());
create policy sc_del on public.site_content for delete to authenticated using (public.is_owner());
