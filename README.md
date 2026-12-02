# Tutorly

Tutorly is a Next.js App Router platform for student-to-tutor matching and tutor self-registration. Student search and tutor contact happen on the web app. WhatsApp is an optional link to the separately operated support bot; there is no in-app chat.

## Features

- Students submit learning requirements and see active tutors matched by budget, location, class, curriculum, tutor gender, teaching mode, student gender, and qualification.
- Students copy a matching tutor’s phone number. The app does not create individual tutor WhatsApp links.
- Tutors self-register teaching details. Tutor accounts cannot access student search or match pages.
- Admin users can view metrics, student requests, and activate or pause tutor listings.
- Shared enums and paths are maintained in `config/`.
- PostgreSQL schema and array indexes are defined with Drizzle ORM.

## Development setup

Requirements: Node.js 20.9+, npm, and a Supabase PostgreSQL database.

1. Install packages:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and set:
   - `DATABASE_URL`: Supabase PostgreSQL connection string used by Drizzle and Drizzle Kit. Prefer the shared transaction-mode pooler; prepared statements are disabled for compatibility.
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: the Supabase project URL and publishable key used by the browser/server clients and session-refresh proxy. These are public client credentials; never use a service-role key here.
   - `SESSION_SECRET`: a private random secret of at least 32 characters. Generate one with `openssl rand -base64 48`.
   - `WHATSAPP_BOT_NUMBER`: optional international number containing digits only, without `+`. Leave unset until the official bot account is available.

3. Create or update database tables:

   ```sh
   npm run db:push
   ```

   Review the Drizzle Kit schema diff before applying it to a production database.

   After the schema is present, apply `supabase/migrations/20261130180000_allow_auth_attempt.sql` to create the atomic authentication rate-limit function used by the app.

4. Start the development server:

   ```sh
   npm run dev
   ```

The health endpoint is `/api/health`. It returns `503` until `DATABASE_URL` is configured and the database is reachable.

## Admin account

Public registration only allows `student` and `tutor` roles. To grant administrator access, create a regular account and promote that user's role in a trusted database console:

```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

Sign out and sign in again after promotion so the session receives the administrator role. Never expose database credentials or allow public clients to set the `admin` role.

## Configuration and schema changes

- Edit `config/enums.ts` to add or change valid form values, then update any associated UI copy if necessary. Zod schemas consume these same choices.
- Edit `config/routes.ts` for centralized URL and role-permission definitions.
- Edit `config/site.ts` for the brand and environment-derived WhatsApp support URL.
- Edit `db/schema.ts` for table changes and inferred database types. Run `npm run db:push` against a development database, inspect the proposed changes, then use a reviewed migration process for production.
- Keep values lowercase and trimmed at write time using `lib/utils/formatters.ts`; existing records should be normalized during a reviewed migration if changing existing value conventions.

## Security and operations

- Passwords are hashed with bcrypt (12 rounds); sessions are signed with HS256 and stored in HTTP-only, SameSite=Lax cookies.
- The Next.js proxy refreshes Supabase Auth cookies and enforces app-role separation and CSP/security headers. Next.js Server Actions validate form payloads with Zod and use Next's origin checks.
- Authentication attempts are rate limited using database-backed timestamps (five attempts per minute per observed client IP).
- Tutor contact information appears only in matching results and the admin portal. Public tutor previews omit phone numbers.
- Keep `DATABASE_URL` and `SESSION_SECRET` server-only. `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is safe for browser use; never expose a service-role key. Configure your deployment proxy to set `x-real-ip` accurately for effective per-IP rate limiting.

Deploy on a Node.js-compatible Next.js host. Configure the environment variables and database networking/credentials, apply the reviewed schema update, and verify `/api/health` before enabling traffic.
