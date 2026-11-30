-- Database objects for abdullahnurata.com (Next.js reconstruction).
-- Only the server (service role key) talks to these tables; RLS is enabled with no
-- public policies so the anon key cannot read or write anything.

create extension if not exists pgcrypto;

-- Newsletter: "E-posta listesine abone olun" form (blog + İletişim pages)
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  consent boolean not null default false,
  source text,
  created_at timestamptz not null default now()
);
alter table public.subscribers enable row level security;

-- Blog comments ("Yorumlar"). New comments are stored as 'pending' and only
-- 'approved' comments are shown on the site.
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_slug text not null,
  author_name text not null check (char_length(author_name) between 1 and 80),
  body text not null check (char_length(body) between 1 and 5000),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);
create index if not exists comments_post_slug_idx on public.comments (post_slug, created_at);
alter table public.comments enable row level security;

-- View / like counters shown in the blog feed and on posts.
create table if not exists public.post_stats (
  slug text primary key,
  views integer not null default 0,
  likes integer not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.post_stats enable row level security;

create or replace function public.increment_post_view(p_slug text)
returns void
language sql
security definer
set search_path = public
as $$
  insert into public.post_stats (slug, views) values (p_slug, 1)
  on conflict (slug) do update set views = post_stats.views + 1, updated_at = now();
$$;

create or replace function public.change_post_likes(p_slug text, p_delta integer)
returns integer
language sql
security definer
set search_path = public
as $$
  insert into public.post_stats (slug, likes) values (p_slug, greatest(p_delta, 0))
  on conflict (slug) do update set likes = greatest(post_stats.likes + p_delta, 0), updated_at = now()
  returning likes;
$$;

revoke all on function public.increment_post_view(text) from public, anon, authenticated;
revoke all on function public.change_post_likes(text, integer) from public, anon, authenticated;
