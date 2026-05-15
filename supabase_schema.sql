-- Books table schema for Supabase
-- Run this in the Supabase SQL Editor

-- 1. Create the books table
create table if not exists public.books (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  author text not null,
  category text,
  rating integer not null check (rating >= 1 and rating <= 5),
  memo text,
  read_date date not null default current_date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  user_id uuid default auth.uid()
);

-- 2. Enable Row Level Security (RLS)
alter table public.books enable row level security;

-- 3. Create policies (For demo/practice, allowing public access. In production, restrict by user_id)
create policy "Allow public read access" on public.books
  for select using (true);

create policy "Allow public insert access" on public.books
  for insert with check (true);

create policy "Allow public update access" on public.books
  for update using (true);

create policy "Allow public delete access" on public.books
  for delete using (true);

-- 4. Create an index on read_date for better performance when sorting
create index if not exists books_read_date_idx on public.books (read_date desc);
