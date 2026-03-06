# Willkommen Magazine

Ένα travel magazine site σε ύφος travel.gr, χτισμένο από το 0 με Next.js + Tailwind + Supabase.

## Τι περιλαμβάνει
- homepage τύπου editorial / travel magazine
- σελίδες κατηγοριών
- dynamic article pages
- admin σελίδα για νέα άρθρα
- fallback sample content όταν δεν έχει συνδεθεί Supabase
- έτοιμο για GitHub + Vercel

## Τοπικά
```bash
npm install
npm run dev
```

## Deploy σε Vercel
1. Ανέβασε το project σε GitHub.
2. Κάνε import το repo στο Vercel.
3. Βάλε τα env vars από το `.env.example`.
4. Κάνε redeploy.

## Supabase SQL
Τρέξε αυτό στο SQL editor:

```sql
create table if not exists posts (
  id bigint generated always as identity primary key,
  slug text unique not null,
  title text not null,
  category text not null,
  location text not null,
  excerpt text not null,
  content text not null,
  image text not null,
  featured boolean default false,
  published_at date default now()
);

alter table posts enable row level security;

drop policy if exists "Public can read posts" on posts;
drop policy if exists "Public can insert posts" on posts;

create policy "Public can read posts"
on posts for select
using (true);

create policy "Public can insert posts"
on posts for insert
with check (true);
```

## Admin
Μετά το deploy, άνοιξε `/admin` για να ανεβάζεις άρθρα.
