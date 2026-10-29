alter table public.profiles
    add column status text not null default 'Open to work',
    add column location text not null default '',
    add constraint profiles_status_length check (char_length(status) <= 40),
    add constraint profiles_location_length check (char_length(location) <= 60);

alter table public.blocks
    add column url text not null default '',
    add constraint blocks_url_length check (char_length(url) <= 500),
    add constraint blocks_url_scheme check (url = '' or url ~* '^(https?://|mailto:)');