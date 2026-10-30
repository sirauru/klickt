alter table public.profiles
    add column contact text not null default '',
    add constraint profiles_contact_length check (char_length(contact) <= 200);