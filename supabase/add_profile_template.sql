alter table public.profiles
    add column template text not null default '',
    add constraint profiles_template_valid check (
        template in ('', 'blank', 'developer', 'streamer', 'creator', 'resume', 'freelancer')
    );