alter table public.profiles
    add column avatar_path text not null default '',
    add constraint profiles_avatar_path_format check (
        avatar_path = ''
        or (
            avatar_path ~ '^[0-9a-f-]{36}/avatar-[0-9a-f-]{36}\.(webp|jpg)$'
            and split_part(avatar_path, '/', 1) = id::text
        )
    );