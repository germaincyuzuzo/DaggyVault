## Daggy Vault Showroom

Modern showroom-style web application for a physical clothing and footwear store, built with Next.js (App Router), Tailwind CSS and Supabase.

### Tech stack

- **Frontend**: Next.js (App Router), React, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, RLS)

### Environment variables

Copy `.env.local.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

These should come from your Supabase project settings.

### Local development

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open `http://localhost:3000` in your browser.

### Supabase: schema and RLS

Run the following SQL in your Supabase project (SQL editor) to create tables:

```sql
-- 1. profiles
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  created_at timestamp with time zone default now()
);

-- 2. products
create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10, 2) not null default 0,
  image_url text,
  category text,
  created_at timestamp with time zone default now()
);

-- 3. carts
create table public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamp with time zone default now()
);

-- 4. cart_items
create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts (id) on delete cascade,
  product_id uuid not null references public.products (id),
  quantity integer not null default 1 check (quantity > 0)
);

-- 5. contact_messages
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamp with time zone default now()
);
```

#### Enable Row Level Security

```sql
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.contact_messages enable row level security;
```

#### Policies

**Profiles**

```sql
-- Users can view their own profile
create policy "Users can view own profile"
on public.profiles
for select
using (auth.uid() = id);

-- Users can insert their own profile (used right after signup)
create policy "Users can insert own profile"
on public.profiles
for insert
with check (auth.uid() = id);

-- Users can update their own profile
create policy "Users can update own profile"
on public.profiles
for update
using (auth.uid() = id)
with check (auth.uid() = id);
```

**Products (publicly readable, admin-managed)**

```sql
-- Anyone can read products
create policy "Anyone can read products"
on public.products
for select
using (true);

-- Optional: only service role / admins can modify products
create policy "Only service role can modify products"
on public.products
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');
```

**Carts (each user only sees own cart)**  

```sql
-- Users can select their own carts
create policy "Users can select own carts"
on public.carts
for select
using (auth.uid() = user_id);

-- Users can insert their own carts
create policy "Users can insert own carts"
on public.carts
for insert
with check (auth.uid() = user_id);

-- Users can update/delete their own carts
create policy "Users can modify own carts"
on public.carts
for update, delete
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
```

**Cart items (scoped through user cart)**  

```sql
-- Helper: ensure cart belongs to current user
create policy "Users can manage items of own carts"
on public.cart_items
for select, insert, update, delete
using (
  exists (
    select 1
    from public.carts c
    where c.id = cart_items.cart_id
      and c.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.carts c
    where c.id = cart_items.cart_id
      and c.user_id = auth.uid()
  )
);
```

**contact_messages (public insert-only)**  

```sql
-- Anyone can insert a message
create policy "Anyone can insert contact messages"
on public.contact_messages
for insert
with check (true);

-- Only service role can read or modify (optional)
create policy "Only service role can read contact messages"
on public.contact_messages
for select, update, delete
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');
```

### Connecting to Supabase

1. Create a new Supabase project.
2. Copy your project URL and anonymous public API key from **Project Settings → API**.
3. Paste them into `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Run the SQL schema and RLS policy blocks above in the Supabase SQL editor.
5. Add some sample rows into the `products` table for the showroom.

### Deployment

#### Vercel

1. Push this project to a Git repository (GitHub, GitLab, etc.).
2. In Vercel, create a new project from that repo.
3. Add the environment variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in **Project Settings → Environment Variables**.
4. Deploy using the default Next.js build command (`npm run build`) and output.

#### Netlify

1. Push this project to a Git repository.
2. In Netlify, create a new site from that repo.
3. Set the build command to `npm run build` and publish directory to `.next`.
4. Add the environment variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in **Site settings → Build & deploy → Environment**.
5. Deploy the site.

# DaggyVault
