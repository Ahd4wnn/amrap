-- =============================================
-- ARMRAP — Full Schema v2
-- =============================================

create extension if not exists "uuid-ossp";

-- =============================================
-- PROFILES
-- =============================================
create table public.profiles (
  id          uuid references auth.users(id) on delete cascade primary key,
  full_name   text,
  avatar_url  text,
  is_admin    boolean default false,
  created_at  timestamptz default now()
);

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name'
  );
  return new;
end;
$$ language plpgsql security definer;

-- Drop trigger if it already exists before creating
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- =============================================
-- COURSES
-- =============================================
create table public.courses (
  id             uuid default uuid_generate_v4() primary key,
  slug           text unique not null,
  title          text not null,
  category       text not null,
  description    text,
  price          integer not null,
  original_price integer,
  discount_label text,
  icon           text,
  gradient       text,
  rating         numeric(2,1) default 4.9,
  review_count   integer default 0,
  is_published   boolean default true,
  created_at     timestamptz default now()
);

-- =============================================
-- INSTRUCTORS
-- =============================================
create table public.instructors (
  id        uuid default uuid_generate_v4() primary key,
  name      text not null,
  bio       text,
  avatar    text,
  course_id uuid references public.courses(id) on delete cascade
);

-- =============================================
-- COURSE LEARNS (what you'll learn bullets)
-- =============================================
create table public.course_learns (
  id        uuid default uuid_generate_v4() primary key,
  course_id uuid references public.courses(id) on delete cascade,
  item      text not null,
  position  integer not null
);

-- =============================================
-- MODULES
-- =============================================
create table public.modules (
  id        uuid default uuid_generate_v4() primary key,
  course_id uuid references public.courses(id) on delete cascade,
  title     text not null,
  position  integer not null
);

-- =============================================
-- LESSONS
-- =============================================
create table public.lessons (
  id         uuid default uuid_generate_v4() primary key,
  module_id  uuid references public.modules(id) on delete cascade,
  title      text not null,
  video_url  text,
  duration   integer,
  position   integer not null,
  is_free    boolean default false
);

-- =============================================
-- ENROLLMENTS
-- =============================================
create table public.enrollments (
  id          uuid default uuid_generate_v4() primary key,
  user_id     uuid references auth.users(id) on delete cascade,
  course_id   uuid references public.courses(id) on delete cascade,
  enrolled_at timestamptz default now(),
  unique(user_id, course_id)
);

-- =============================================
-- LESSON PROGRESS
-- =============================================
create table public.lesson_progress (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade,
  lesson_id    uuid references public.lessons(id) on delete cascade,
  completed    boolean default false,
  completed_at timestamptz,
  unique(user_id, lesson_id)
);

-- =============================================
-- ORDERS
-- =============================================
create table public.orders (
  id          uuid default uuid_generate_v4() primary key,
  user_id     uuid references auth.users(id) on delete cascade,
  course_id   uuid references public.courses(id) on delete cascade,
  amount      integer not null,
  status      text default 'pending',
  payment_id  text,
  created_at  timestamptz default now()
);

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================

alter table public.profiles       enable row level security;
alter table public.courses        enable row level security;
alter table public.instructors    enable row level security;
alter table public.course_learns  enable row level security;
alter table public.modules        enable row level security;
alter table public.lessons        enable row level security;
alter table public.enrollments    enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.orders         enable row level security;

-- Profiles
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);
create policy "Admins can view all profiles"
  on public.profiles for select
  using (exists (
    select 1 from public.profiles
    where id = auth.uid() and is_admin = true
  ));

-- Courses, Modules, Lessons, Instructors, Learns — public read
create policy "Public read courses"
  on public.courses for select using (is_published = true);
create policy "Public read modules"
  on public.modules for select using (true);
create policy "Public read lessons"
  on public.lessons for select using (true);
create policy "Public read instructors"
  on public.instructors for select using (true);
create policy "Public read course_learns"
  on public.course_learns for select using (true);

-- Enrollments
create policy "Users view own enrollments"
  on public.enrollments for select using (auth.uid() = user_id);
create policy "Users can enroll"
  on public.enrollments for insert with check (auth.uid() = user_id);

-- Lesson Progress
create policy "Users manage own progress"
  on public.lesson_progress for all using (auth.uid() = user_id);

-- Orders
create policy "Users view own orders"
  on public.orders for select using (auth.uid() = user_id);
create policy "Users create orders"
  on public.orders for insert with check (auth.uid() = user_id);
create policy "Admins view all orders"
  on public.orders for select
  using (exists (
    select 1 from public.profiles
    where id = auth.uid() and is_admin = true
  ));

-- =============================================
-- SEED DATA — 3 Courses
-- =============================================

insert into public.courses (slug, title, category, description, price, original_price, discount_label, icon, gradient, rating, review_count) values
('digital-marketing-mastery', 'Digital Marketing Mastery', 'Marketing', 'SEO, social media, paid ads, and analytics — everything to grow a brand online.', 499900, 799900, '37% OFF', '📈', 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 4.9, 128),
('video-editing-pro', 'Video Editing Pro', 'Video', 'From raw footage to cinematic edits using Premiere Pro and After Effects.', 399900, 699900, '42% OFF', '🎬', 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', 4.9, 94),
('graphic-design-fundamentals', 'Graphic Design Fundamentals', 'Design', 'Typography, composition, branding and Figma — build a portfolio that stands out.', 349900, 599900, '41% OFF', '🎨', 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', 4.8, 76)
on conflict (slug) do nothing;
