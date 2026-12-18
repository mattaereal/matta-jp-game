# Matta — Ultra-Minimal Auth, Cloud Sync & Teacher Tracking Plan (Supabase)

> [!NOTE]
> **Status:** Planned & documented only (not implemented yet). Matta continues running 100% offline with `localStorage` until you decide to activate this phase.

---

## 1. Architecture Overview

Matta is a static React SPA hosted on GitHub Pages (`https://mattaereal.github.io/matta-jp-game/`). Using **Supabase Free Tier**, the browser talks directly to Supabase Auth + Postgres using the safe public `anon` key while **Postgres Row-Level Security (RLS)** enforces every privacy rule at the database level — **zero backend server to host or maintain**.

```mermaid
flowchart LR
  App["Matta Static SPA (GitHub Pages)"] -->|"localStorage (Guest / Offline)"| Local["Instant Local Save"]
  App -->|"Magic Link / Google OAuth"| Auth["Supabase Auth"]
  App -->|"RLS-protected CRUD (anon key)"| DB["Supabase Postgres"]
  DB -->|"Own rows read/write"| Student["Student Progress & Settings"]
  DB -->|"Read-only via active teacher_links"| Teacher["Teacher (Sensei) Dashboard"]
```

### Free Tier & Practical Limits
- **Cost:** \$0/month, no credit card required.
- **Limits:** 50,000 monthly active users, 500 MB Postgres database, unlimited API requests.
- **One Caveat to Keep in Mind:** Supabase free projects pause after **7 consecutive days of zero database activity**. You can unpause in 1 click from the Supabase dashboard (or keep it warm naturally as long as anyone studies once a week).

---

## 2. Ultra-Minimal User Flow

### A. Guest-First (Zero Friction)
- Anyone can still open Matta and play immediately with no account (`localStorage` works identically to today).
- Signing in is optional and lives cleanly inside **⚙ Settings / Account** (mobile bottom sheet & desktop popover/Notebook).

### B. Ultra-Minimal Sign-In (No Passwords)
1. User enters their email → clicks **"Send Login Link"** (Supabase **Email Magic Link** / 6-digit OTP code).
2. *(Optional Phase 2)* One-click **Continue with Google** OAuth.
3. No password fields, no password-reset flows, no email-confirmation loops.
4. On first sign-in, Matta automatically merges existing `localStorage` progress into the user's cloud row (keeping the higher XP, union of completed challenges/hotspots/stamps/mastered cards, and newest SRS timestamps).

### C. Assigning a Teacher (Sensei Code)
1. **Teacher mode:** Any signed-in user can toggle **"I'm a Teacher (Sensei)"** in Account Settings → automatically generates a short readable invite code (e.g., `MTT-482K`).
2. **Student links a teacher:** Student enters `MTT-482K` in **Account → Assign Teacher** and clicks **Link**.
   - Student immediately sees `"Shared with: Tanaka-sensei (Read-only)"` and a 1-click **Unlink** button to revoke access anytime.
3. **Teacher Dashboard (`Sensei` view):** Teachers see a clean read-only roster of their linked students:
   - Student display name
   - Current class chapter (`Cap. 13`)
   - Total XP, current streak, best streak
   - Completed story challenges, Tokyo stamps, mastered Visual cards, due SRS cards
   - Last active timestamp (relative, e.g. `"2h ago"`)
   - Per-chapter completion breakdown so the teacher knows exactly where the student is stuck before class!

---

## 3. Database Schema & Row-Level Security (Copy-Paste SQL)

When ready, paste this into **Supabase Dashboard → SQL Editor → New Query → Run**:

```sql
-- 1. User profiles (student by default; teachers get a unique short code)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  role text not null default 'student' check (role in ('student', 'teacher')),
  teacher_code text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Synced study progress (mirrors Matta's UserProgress + UserSettings)
create table public.student_progress (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  current_chapter smallint not null default 13 check (current_chapter between 1 and 25),
  xp integer not null default 0 check (xp >= 0),
  streak integer not null default 0 check (streak >= 0),
  completed_count integer not null default 0 check (completed_count >= 0),
  mastered_visual_count integer not null default 0 check (mastered_visual_count >= 0),
  due_srs_count integer not null default 0 check (due_srs_count >= 0),
  progress_json jsonb not null default '{}'::jsonb,
  settings_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Student <-> Teacher links (student owns creation & revocation)
create table public.teacher_links (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (student_id, teacher_id),
  check (student_id <> teacher_id)
);

-- Auto-create profile row on new signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1), 'Learner')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper RPC: student links to a teacher by short invite code (no need to expose all teacher profiles)
create or replace function public.link_teacher_by_code(invite_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  target_teacher record;
begin
  select id, display_name into target_teacher
  from public.profiles
  where role = 'teacher'
    and upper(teacher_code) = upper(trim(invite_code))
  limit 1;

  if target_teacher.id is null then
    raise exception 'Teacher code not found';
  end if;

  if target_teacher.id = auth.uid() then
    raise exception 'Cannot assign yourself as your own teacher';
  end if;

  insert into public.teacher_links (student_id, teacher_id)
  values (auth.uid(), target_teacher.id)
  on conflict (student_id, teacher_id) do nothing;

  return jsonb_build_object(
    'teacher_id', target_teacher.id,
    'teacher_name', target_teacher.display_name
  );
end;
$$;

-- Enable Row-Level Security on every table
alter table public.profiles enable row level security;
alter table public.student_progress enable row level security;
alter table public.teacher_links enable row level security;

-- PROFILES POLICIES
-- Users can read/update their own profile
create policy "Users manage own profile"
  on public.profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Teachers can read display_name of their linked students; students can read their linked teacher's display_name
create policy "Linked teachers and students can view basic profile"
  on public.profiles for select
  using (
    exists (
      select 1 from public.teacher_links tl
      where (tl.teacher_id = auth.uid() and tl.student_id = profiles.id)
         or (tl.student_id = auth.uid() and tl.teacher_id = profiles.id)
    )
  );

-- STUDENT PROGRESS POLICIES
-- Students read/write ONLY their own progress
create policy "Students manage own progress"
  on public.student_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Linked teachers get READ-ONLY visibility into their assigned students' progress
create policy "Teachers read assigned students progress"
  on public.student_progress for select
  using (
    exists (
      select 1 from public.teacher_links tl
      where tl.teacher_id = auth.uid()
        and tl.student_id = student_progress.user_id
    )
  );

-- TEACHER LINKS POLICIES
-- Students can view, create, and delete their own teacher links
create policy "Students manage own teacher links"
  on public.teacher_links for all
  using (auth.uid() = student_id)
  with check (auth.uid() = student_id);

-- Teachers can view (and optionally remove) links pointing to them
create policy "Teachers view their student links"
  on public.teacher_links for select
  using (auth.uid() = teacher_id);

create policy "Teachers can remove a student link"
  on public.teacher_links for delete
  using (auth.uid() = teacher_id);
```

---

## 4. Step-by-Step Setup Checklist (When Ready to Activate)

1. **Create a free Supabase project** at `https://supabase.com` (choose the closest region, e.g., South America `sa-east-1` São Paulo for lowest latency from Argentina).
2. **Run the SQL above** in **SQL Editor**.
3. **Configure Auth Redirect URLs** in **Authentication → URL Configuration**:
   - **Site URL:** `https://mattaereal.github.io/matta-jp-game/`
   - **Redirect URLs:**
     - `https://mattaereal.github.io/matta-jp-game/**`
     - `http://localhost:5173/**` *(for local testing)*
4. **Enable Providers** in **Authentication → Providers**:
   - **Email:** Enabled (Magic Link / Email OTP ON; password optional).
   - *(Optional)* **Google:** Paste Google OAuth Client ID & Secret if you also want 1-tap Google login.
5. **Add Build-Time Environment Variables** to GitHub repo **Settings → Secrets and variables → Actions → Variables**:
   - `VITE_SUPABASE_URL` (e.g., `https://<project-ref>.supabase.co`)
   - `VITE_SUPABASE_ANON_KEY` (the public `anon` key — safe in client bundles because RLS protects all tables; **never** expose the `service_role` key!).
6. **Update `.github/workflows/deploy.yml`** to pass those two `VITE_SUPABASE_*` variables into the `npm run build` step.

---

## 5. Planned Frontend Modules (Clean & Minimal)

When you give the green light, we will add only **4 small files** + lightweight wiring:

1. `src/services/supabaseClient.ts` — Creates the `@supabase/supabase-js` client only if `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured (graceful offline fallback otherwise).
2. `src/services/cloudSync.ts` — Handles Magic Link login, debounced cloud writes (`student_progress`), safe conflict-free merge of local + cloud `UserProgress` on login, teacher-code generation, `link_teacher_by_code` RPC, unlink, and teacher roster fetch.
3. `src/components/AccountSyncPanel.tsx` — Minimal bilingual UI inside the **Settings / Notebook** view:
   - Logged out: single email input + **"Send Magic Link"** button (plus optional Google button).
   - Logged in: display name, sync status pill (`Synced`), **"Assign Teacher"** code input (`MTT-482K`) + Unlink button, and **"Teacher Mode"** toggle showing their shareable code.
4. `src/components/TeacherDashboardModal.tsx` — Clean read-only Sensei view (Base UI Dialog on desktop / Vaul sheet on mobile) listing linked students, chapter progress, XP/streak, mastered cards, due SRS count, and last-active time.
