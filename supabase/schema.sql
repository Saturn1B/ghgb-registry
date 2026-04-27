create table if not exists creators (
  id uuid primary key default gen_random_uuid(),
  display_name text not null,
  social_type text not null check (
    social_type in ('instagram', 'facebook', 'x', 'tiktok', 'youtube', 'website', 'other')
  ),
  social_url text,
  created_at timestamptz default now()
);

create table if not exists cards (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references creators(id) on delete cascade,
  title text not null,
  card_number text unique not null,
  type text not null check (
    type in ('individual', 'group', 'variant', 'event')
  ),
  bio text,
  front_image_url text,
  back_image_url text,
  created_at timestamptz default now()
);

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  role text not null default 'member' check (
    role in ('member', 'admin')
  ),
  created_at timestamptz default now()
);

create table if not exists user_cards (
  user_id uuid references auth.users(id) on delete cascade,
  card_id uuid references cards(id) on delete cascade,
  status text not null check (
    status in ('received', 'missing', 'wanted')
  ),
  updated_at timestamptz default now(),
  primary key (user_id, card_id)
);

alter table creators enable row level security;
alter table cards enable row level security;
alter table profiles enable row level security;
alter table user_cards enable row level security;

create policy "Anyone can read creators"
on creators for select
using (true);

create policy "Anyone can read cards"
on cards for select
using (true);

create policy "Users can read own profile"
on profiles for select
using (auth.uid() = id);

create policy "Users can update own profile"
on profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Users can read own collection"
on user_cards for select
using (auth.uid() = user_id);

create policy "Users can insert own collection"
on user_cards for insert
with check (auth.uid() = user_id);

create policy "Users can update own collection"
on user_cards for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete own collection"
on user_cards for delete
using (auth.uid() = user_id);

create policy "Admins can insert creators"
on creators for insert
with check (
  exists (
    select 1 from profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  )
);

create policy "Admins can update creators"
on creators for update
using (
  exists (
    select 1 from profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  )
);

create policy "Admins can delete creators"
on creators for delete
using (
  exists (
    select 1 from profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  )
);

create policy "Admins can insert cards"
on cards for insert
with check (
  exists (
    select 1 from profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  )
);

create policy "Admins can update cards"
on cards for update
using (
  exists (
    select 1 from profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  )
);

create policy "Admins can delete cards"
on cards for delete
using (
  exists (
    select 1 from profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  )
);