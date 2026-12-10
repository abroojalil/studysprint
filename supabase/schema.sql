create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);

create unique index decks_name_unique on decks (lower(name));

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

-- Lock both tables: no access from the browser.
-- Only the server (with the secret key) can read and write.
alter table decks enable row level security;
alter table cards enable row level security;

-- New Supabase projects do not always grant new tables to the API roles.
grant select, insert, update, delete on decks, cards to service_role;
