-- Supabase SQL Schema for Vtocube

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table (extends Supabase auth.users)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Medications table
create table medications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  dosage text not null,
  frequency text not null, -- 'daily', 'twice_daily', 'custom'
  times text[] not null, -- ['08:00', '20:00']
  start_date date not null,
  end_date date,
  notes text,
  active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Medication reminders/logs
create table medication_logs (
  id uuid default uuid_generate_v4() primary key,
  medication_id uuid references medications(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  scheduled_time timestamp with time zone not null,
  taken_time timestamp with time zone,
  status text check (status in ('pending', 'taken', 'missed', 'skipped')) default 'pending',
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- AI chat history
create table ai_conversations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  message text not null,
  response text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security (RLS) Policies
alter table profiles enable row level security;
alter table medications enable row level security;
alter table medication_logs enable row level security;
alter table ai_conversations enable row level security;

-- Profiles policies
create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

-- Medications policies
create policy "Users can view own medications"
  on medications for select
  using (auth.uid() = user_id);

create policy "Users can insert own medications"
  on medications for insert
  with check (auth.uid() = user_id);

create policy "Users can update own medications"
  on medications for update
  using (auth.uid() = user_id);

create policy "Users can delete own medications"
  on medications for delete
  using (auth.uid() = user_id);

-- Medication logs policies
create policy "Users can view own logs"
  on medication_logs for select
  using (auth.uid() = user_id);

create policy "Users can insert own logs"
  on medication_logs for insert
  with check (auth.uid() = user_id);

create policy "Users can update own logs"
  on medication_logs for update
  using (auth.uid() = user_id);

-- AI conversations policies
create policy "Users can view own conversations"
  on ai_conversations for select
  using (auth.uid() = user_id);

create policy "Users can insert own conversations"
  on ai_conversations for insert
  with check (auth.uid() = user_id);

-- Indexes for better performance
create index medications_user_id_idx on medications(user_id);
create index medication_logs_user_id_idx on medication_logs(user_id);
create index medication_logs_medication_id_idx on medication_logs(medication_id);
create index medication_logs_scheduled_time_idx on medication_logs(scheduled_time);
create index ai_conversations_user_id_idx on ai_conversations(user_id);
