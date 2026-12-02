# Architecture

```text
Students / Tutors / Admins
            |
            v
Next.js App Router (UI, Server Actions, Middleware, health route)
       |                |                        |
       | Drizzle ORM    | Supabase SSR clients  | optional official support link
       v                v                        v
Supabase PostgreSQL  Supabase Auth          External n8n WhatsApp bot
```

## Request and data flow

- Public landing/about/tutor showcase pages are rendered by the App Router. The showcase intentionally excludes phone numbers.
- `/find-tutor` validates a student request, stores it in `students`, then redirects with non-secret match criteria to `/matches`.
- `/matches` uses Drizzle parameterized expressions and Postgres array-overlap operators to select only active tutors within the stated budget and preferences. The client copy action exposes only the matching tutor's raw number for clipboard copying.
- `/tutor/register` validates and normalizes tutor profile values before inserting an active profile. It is self-registration; there is no student directory or inbound student-search feature for tutors.
- Login/signup actions hash passwords and create signed HTTP-only session cookies. Middleware blocks tutors from student search and requires the `admin` role for `/admin/*`. Admin actions also re-check the current database role.
- `/utils/supabase` provides browser and server clients. The Next.js proxy refreshes Supabase Auth cookies while retaining the app's separate role-based session checks.
- WhatsApp integration is a URL to an externally run bot configured through `WHATSAPP_BOT_NUMBER`. The application does not implement a chat system or individual tutor deep links.

## Database

The Drizzle schema lives in `db/schema.ts` and defines `chat_sessions`, `students`, `tutors`, `users`, and `auth_rate_limits`. Drizzle Kit and server-side application queries use `DATABASE_URL`; the Postgres.js client disables prepared statements for transaction-pooler compatibility. Tutor profile fields `full_name` and `modes` support the registration requirements and learning-mode matching. GIN indexes support array-overlap filters on preferred locations, classes, boards, and modes.

For local development, set `DATABASE_URL` and run:

```sh
npm run db:push
```

Drizzle Kit reads `drizzle.config.ts`. For production, review and apply schema changes through a controlled migration process rather than pushing unreviewed changes automatically.

## Trust boundaries

- Form data is untrusted until parsed by Zod. Database access uses Drizzle parameterization.
- The database role is authoritative for admin actions; the public registration action cannot assign the admin role.
- Session secrets and `DATABASE_URL` are server-side environment variables and must not use `NEXT_PUBLIC_` prefixes. Database credentials are used only by server-side application code. The Supabase publishable key is public; never use a service-role key in browser code.
- The WhatsApp service is outside this application's trust boundary. No bot credentials, message storage, or custom chat behavior is included.
