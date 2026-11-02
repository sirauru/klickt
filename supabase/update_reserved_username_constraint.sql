alter table public.profiles drop constraint profiles_username_reserved;
alter table public.profiles add constraint profiles_username_reserved check (
    username not in ('login', 'signup', 'dashboard', 'auth', 'api', 'admin', 'settings', 'analytics', 'files', 'privacy', 'terms', 'support', 'www')
);