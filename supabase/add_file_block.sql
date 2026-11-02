/* File path column on blocks */
alter table public.blocks
    add column file_path text not null default '',
    add constraint blocks_file_path_format check (
        file_path = ''
        or (
            file_path ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.pdf$'
            and split_part(file_path, '/', 1) = user_id::text
        )
    );

/* Allow the file block type */
alter table public.blocks drop constraint blocks_type_valid;
alter table public.blocks add constraint blocks_type_valid
    check (type in ('link', 'links', 'project', 'text', 'youtube', 'image', 'list', 'tags', 'file'));

/* Public bucket: 5 MB limit, PDF only */
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('block-files', 'block-files', true, 5242880, array['application/pdf'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

/* Each user can only touch files inside a folder named after their user id */
create policy "block_files_select_own" on storage.objects
    for select to authenticated
    using (bucket_id = 'block-files' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "block_files_insert_own" on storage.objects
    for insert to authenticated
    with check (bucket_id = 'block-files' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "block_files_delete_own" on storage.objects
    for delete to authenticated
    using (bucket_id = 'block-files' and (storage.foldername(name))[1] = (select auth.uid())::text);