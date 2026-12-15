-- Run once in Supabase Dashboard > SQL Editor.
-- Accounts authenticate through Supabase Auth. Profiles and stats belong to auth.uid().

create table if not exists public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    username text not null check (username ~ '^[A-Za-z0-9_-]{1,16}$'),
    username_key text not null unique,
    game_data jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now(),
    check (username !~ '[[:cntrl:]]')
);

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (game_data) on public.profiles to authenticated;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
    on public.profiles
    for select
    to authenticated
    using (auth.uid() = id);

drop policy if exists "Users can update their own game data" on public.profiles;
create policy "Users can update their own game data"
    on public.profiles
    for update
    to authenticated
    using (auth.uid() = id)
    with check (auth.uid() = id);

create or replace function public.create_baiely_profile()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
    requested_username text := btrim(coalesce(new.raw_user_meta_data->>'username', ''));
    normalized_username text;
begin
    if requested_username !~ '^[A-Za-z0-9_-]{1,16}$' then
        raise exception 'invalid_username';
    end if;

    normalized_username := lower(normalize(requested_username, NFKC));
    insert into public.profiles (id, username, username_key)
    values (new.id, requested_username, normalized_username);
    return new;
exception
    when unique_violation then
        raise exception using errcode = '23505', message = 'username_taken';
end;
$$;

revoke all on function public.create_baiely_profile() from public, anon, authenticated;
drop trigger if exists create_baiely_profile_after_signup on auth.users;
create trigger create_baiely_profile_after_signup
    after insert on auth.users
    for each row execute function public.create_baiely_profile();

-- Preserve the earlier device-based leaderboard if its setup SQL was run before accounts.
do $$
begin
    if to_regclass('public.world_records') is not null
        and not exists (
            select 1 from information_schema.columns
            where table_schema = 'public'
                and table_name = 'world_records'
                and column_name = 'user_id'
        ) then
        if to_regclass('public.world_records_legacy') is not null then
            raise exception 'Both old and new world leaderboard tables exist; archive the old table manually first.';
        end if;
        alter table public.world_records rename to world_records_legacy;
        drop index if exists public.world_records_time_ms_idx;
        alter table public.world_records_legacy enable row level security;
        revoke all on public.world_records_legacy from anon, authenticated;
        drop policy if exists "Anyone can read world records" on public.world_records_legacy;
    end if;
end;
$$;

drop function if exists public.submit_world_record(uuid, text, bigint);
drop function if exists public.get_world_position(bigint);

create table if not exists public.world_records (
    user_id uuid primary key references public.profiles(id) on delete cascade,
    username text not null,
    time_ms bigint not null check (time_ms > 0),
    updated_at timestamptz not null default now()
);

create index if not exists world_records_time_ms_idx
    on public.world_records (time_ms asc, username asc);

alter table public.world_records enable row level security;
revoke all on public.world_records from anon, authenticated;
grant select (username, time_ms) on public.world_records to anon, authenticated;

drop policy if exists "Anyone can read world records" on public.world_records;
create policy "Anyone can read world records"
    on public.world_records
    for select
    to anon, authenticated
    using (true);

create or replace function public.submit_world_record(p_time_ms bigint)
returns table (username text, time_ms bigint, updated_at timestamptz)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
    current_user_id uuid := auth.uid();
    current_username text;
begin
    if current_user_id is null or p_time_ms is null or p_time_ms <= 0 then
        raise exception 'invalid_world_record';
    end if;

    select profile.username into current_username
    from public.profiles as profile
    where profile.id = current_user_id;

    if current_username is null then
        raise exception 'profile_not_found';
    end if;

    return query
    insert into public.world_records as current_record (user_id, username, time_ms)
    values (current_user_id, current_username, p_time_ms)
    on conflict (user_id) do update
        set username = excluded.username,
            time_ms = excluded.time_ms,
            updated_at = now()
        where excluded.time_ms < current_record.time_ms
    returning current_record.username, current_record.time_ms, current_record.updated_at;
end;
$$;

create or replace function public.get_world_position()
returns bigint
language sql
stable
security definer
set search_path = public, pg_temp
as $$
    select case
        when own_record.time_ms is null then null
        else 1 + (
            select count(*)
            from public.world_records as other_record
            where other_record.time_ms < own_record.time_ms
        )
    end
    from (
        select time_ms
        from public.world_records
        where user_id = auth.uid()
    ) as own_record;
$$;

revoke all on function public.submit_world_record(bigint) from public, anon, authenticated;
revoke all on function public.get_world_position() from public, anon, authenticated;
grant execute on function public.submit_world_record(bigint) to authenticated;
grant execute on function public.get_world_position() to authenticated;
