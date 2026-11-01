alter table public.profiles drop constraint profiles_theme_valid;
alter table public.profiles add constraint profiles_theme_valid
    check (theme in ('minimal', 'dark', 'bold', 'blue', 'purple', 'pink', 'red', 'green'));

alter table public.blocks drop constraint blocks_type_valid;
alter table public.blocks add constraint blocks_type_valid
    check (type in ('link', 'links', 'project', 'text', 'youtube', 'image', 'list', 'tags'));

alter table public.blocks drop constraint blocks_content_length;
alter table public.blocks add constraint blocks_content_length check (char_length(content) <= 4000);