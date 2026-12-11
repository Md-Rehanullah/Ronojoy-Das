-- Ronojoy portfolio content table and public image bucket.
-- Run this whole file once in Supabase Dashboard > SQL Editor.

create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in (
    'Poster design',
    'Social media post',
    'Carousel design',
    'Printable design',
    'Branding & Identity',
    'Work for Shippin',
    'LinkedIn banner',
    'Other works'
  )),
  title text not null,
  client text not null default '',
  kind text not null default 'Design',
  caption text not null default '',
  alt_text text not null default '',
  file_path text not null unique,
  source_name text not null,
  sort_order bigint not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  unique (category, source_name)
);

alter table public.portfolio_items enable row level security;
grant select on public.portfolio_items to anon, authenticated;
grant insert, update, delete on public.portfolio_items to authenticated;

drop policy if exists "Anyone can read published portfolio work" on public.portfolio_items;
create policy "Anyone can read published portfolio work"
  on public.portfolio_items for select to anon, authenticated
  using (is_published = true);

drop policy if exists "Ronojoy can add portfolio work" on public.portfolio_items;
create policy "Ronojoy can add portfolio work"
  on public.portfolio_items for insert to authenticated
  with check ((select auth.jwt() ->> 'email') in ('mdrehanullah99@gmail.com', 'design.jpeg01@gmail.com'));

drop policy if exists "Ronojoy can edit portfolio work" on public.portfolio_items;
create policy "Ronojoy can edit portfolio work"
  on public.portfolio_items for update to authenticated
  using ((select auth.jwt() ->> 'email') in ('mdrehanullah99@gmail.com', 'design.jpeg01@gmail.com'))
  with check ((select auth.jwt() ->> 'email') in ('mdrehanullah99@gmail.com', 'design.jpeg01@gmail.com'));

drop policy if exists "Ronojoy can remove portfolio work" on public.portfolio_items;
create policy "Ronojoy can remove portfolio work"
  on public.portfolio_items for delete to authenticated
  using ((select auth.jwt() ->> 'email') in ('mdrehanullah99@gmail.com', 'design.jpeg01@gmail.com'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-artwork',
  'portfolio-artwork',
  true,
  15728640,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Ronojoy can upload portfolio images" on storage.objects;
create policy "Ronojoy can upload portfolio images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'portfolio-artwork'
    and (select auth.jwt() ->> 'email') in ('mdrehanullah99@gmail.com', 'design.jpeg01@gmail.com')
  );

drop policy if exists "Ronojoy can list portfolio image records" on storage.objects;
create policy "Ronojoy can list portfolio image records"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'portfolio-artwork'
    and (select auth.jwt() ->> 'email') in ('mdrehanullah99@gmail.com', 'design.jpeg01@gmail.com')
  );

drop policy if exists "Ronojoy can replace portfolio images" on storage.objects;
create policy "Ronojoy can replace portfolio images"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'portfolio-artwork'
    and (select auth.jwt() ->> 'email') in ('mdrehanullah99@gmail.com', 'design.jpeg01@gmail.com')
  )
  with check (
    bucket_id = 'portfolio-artwork'
    and (select auth.jwt() ->> 'email') in ('mdrehanullah99@gmail.com', 'design.jpeg01@gmail.com')
  );

drop policy if exists "Ronojoy can remove portfolio images" on storage.objects;
create policy "Ronojoy can remove portfolio images"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'portfolio-artwork'
    and (select auth.jwt() ->> 'email') in ('mdrehanullah99@gmail.com', 'design.jpeg01@gmail.com')
  );
