/* Profiles: one row per user */
create table public.profiles (
    id uuid primary key references auth.users (id) on delete cascade,
    username text not null unique,
    display_name text not null default '',
    bio text not null default '',
    theme text not null default 'minimal',
    is_published boolean not null default false,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint profiles_username_format check (username ~ '^[a-z0-9-]{3,30}$'),
    constraint profiles_username_reserved check (
        username not in ('login', 'signup', 'dashboard', 'auth', 'api', 'admin', 'settings', 'analytics', 'www')
    ),
    constraint profiles_display_name_length check (char_length(display_name) <= 80),
    constraint profiles_bio_length check (char_length(bio) <= 120),
    constraint profiles_theme_valid check (theme in ('minimal', 'dark', 'bold'))
);

/* Blocks: ordered content of a page */
create table public.blocks (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles (id) on delete cascade,
    type text not null,
    title text not null default '',
    content text not null default '',
    meta text not null default '',
    position integer not null default 0,
    created_at timestamptz not null default now(),
    constraint blocks_type_valid check (type in ('link', 'links', 'project', 'text', 'youtube', 'image')),
    constraint blocks_title_length check (char_length(title) <= 200),
    constraint blocks_content_length check (char_length(content) <= 2000),
    constraint blocks_meta_length check (char_length(meta) <= 50)
);

create index blocks_user_id_position_idx on public.blocks (user_id, position);

/* Keep updated_at current */
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

/* Row Level Security */
alter table public.profiles enable row level security;
alter table public.blocks enable row level security;

create policy "profiles_select" on public.profiles
    for select to anon, authenticated
    using (is_published or (select auth.uid()) = id);

create policy "profiles_insert" on public.profiles
    for insert to authenticated
    with check ((select auth.uid()) = id);

create policy "profiles_update" on public.profiles
    for update to authenticated
    using ((select auth.uid()) = id)
    with check ((select auth.uid()) = id);

create policy "profiles_delete" on public.profiles
    for delete to authenticated
    using ((select auth.uid()) = id);

create policy "blocks_select" on public.blocks
    for select to anon, authenticated
    using (
        (select auth.uid()) = user_id
        or exists (
            select 1 from public.profiles p
            where p.id = blocks.user_id and p.is_published
        )
    );

create policy "blocks_insert" on public.blocks
    for insert to authenticated
    with check ((select auth.uid()) = user_id);

create policy "blocks_update" on public.blocks
    for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

create policy "blocks_delete" on public.blocks
    for delete to authenticated
    using ((select auth.uid()) = user_id);

/* Table access for the API roles */
grant select on public.profiles, public.blocks to anon;
grant select, insert, update, delete on public.profiles, public.blocks to authenticated;