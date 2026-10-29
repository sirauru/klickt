/* Image path column on blocks */
alter table public.blocks
    add column image_path text not null default '',
    add constraint blocks_image_path_format check (
        image_path = ''
        or (
            image_path ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(webp|jpg)$'
            and split_part(image_path, '/', 1) = user_id::text
        )
    );

/* Public bucket: 2 MB limit, WebP and JPEG only */
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('block-images', 'block-images', true, 2097152, array['image/webp', 'image/jpeg'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

/* Each user can only touch files inside a folder named after their user id */
create policy "block_images_select_own" on storage.objects
    for select to authenticated
    using (bucket_id = 'block-images' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "block_images_insert_own" on storage.objects
    for insert to authenticated
    with check (bucket_id = 'block-images' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "block_images_delete_own" on storage.objects
    for delete to authenticated
    using (bucket_id = 'block-images' and (storage.foldername(name))[1] = (select auth.uid())::text);