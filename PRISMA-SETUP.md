# UnicomTeam — database & dashboards setup

Everything the site knows now lives in Postgres: applications, students,
payments, certificates, projects, clients, team, tasks. Two dashboards read it —
`/admin` for you, `/dashboard` for the team.

Follow these steps once.

---

## 1. Create the database (Neon)

1. Go to <https://neon.tech> and sign up (free tier is plenty to start).
2. Create a project — name it `unicomteam`, pick the region closest to your
   users (`eu-central-1` is a good default for Cameroon).
3. Open **Connection string** and copy the **Pooled connection** URL. It looks
   like:

   ```
   postgresql://neondb_owner:PASSWORD@ep-xxxx-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require
   ```

4. Also copy the **direct** (unpooled) URL — same thing without `-pooler`.
   Migrations need it.

---

## 2. Add the environment variables

Append these to your existing `.env` (don't remove anything that's already
there — see `.env.example` for the full picture):

```bash
DATABASE_URL="postgresql://…-pooler…/neondb?sslmode=require"
DIRECT_URL="postgresql://…/neondb?sslmode=require"

API_BASE_URL="http://localhost:3003"
AUTH_SECRET="paste-the-same-random-string-used-by-unicomteam-server"

SEED_ADMIN_PASSWORD="pick-a-strong-password"

SES_REGION=""
SES_FROM_EMAIL="contact@unicomteam.com"
SES_REPLY_TO_EMAIL="contact@unicomteam.com"
```

Generate the secret with:

```bash
openssl rand -base64 32
```

> Set `API_BASE_URL` to the deployed standalone API's origin in production.
> The frontend and standalone server must use the same `AUTH_SECRET`.

Set the SES variables in the app and backend environments, using the Region
containing your verified SES identity. The SES SDK uses the AWS credential
provider chain (prefer an execution role); SES SMTP credentials are not valid
AWS API credentials. Messages are sent directly through SES and do not require
SES templates. While SES remains in the sandbox, recipients must also be
verified. Staff sign-in sends its verification code to the account's email
address; verify those recipient addresses until production access is approved.

---

## 3. Install and create the tables

```bash
npm install
npx prisma generate
npx prisma db push      # creates every table from prisma/schema.prisma
npm run seed            # loads your existing site content into the DB
```

`npm run seed` is safe to re-run — everything is an upsert.

It loads:

- 5 team members from `/about` (each gets a login)
- 5 services from `app/services/data.ts`
- 9 projects from `/projects`, plus the clients behind them
- 7 training programmes, 3 crash courses, 6 internship roles
- the existing certificate `UCT-INT-2026-0015`

For an existing deployment, apply the new staff-login challenge table before
restarting the API:

```bash
cd ../unicomteam-server
npm run db:push
npx prisma generate
```

When it finishes it prints your login:

```
Sign in as obed@unicomteam.com / <SEED_ADMIN_PASSWORD>
```

**Change that password after the first login.**

---

## 4. Run it

```bash
npm --prefix ../unicomteam-server install
npm --prefix ../unicomteam-server run dev
```

In another terminal, run the frontend:

```bash
npm run dev
```

- <http://localhost:3000/login> — sign in
- <http://localhost:3000/admin> — your dashboard
- <http://localhost:3000/dashboard> — what the team sees

`npx prisma studio` opens a spreadsheet-style view of every table, which is
handy while you're getting used to the data.

---

## What changed in the app

| File | What happened |
| --- | --- |
| `prisma/schema.prisma` | **New** — the whole data model |
| `prisma/seed.ts` | **New** — imports your existing hardcoded content |
| `prisma.config.ts` | **New** — Prisma 7 config |
| `lib/prisma.ts` | **New** — client singleton (pg driver adapter) |
| `lib/auth.ts` | Uses the standalone API for session lookups |
| `lib/reference.ts` | **New** — generates `UCT-ENR-2026-0001` style references |
| `lib/certificates.ts` | **Rewritten** — reads Postgres instead of a hardcoded array. `findCertificate` is now **async** |
| `app/api/*` | Requests are proxied to `unicomteam-server` using `API_BASE_URL` |
| `app/verify/[certNo]/page.tsx` | Awaits `findCertificate`, logs each verification |
| `app/login/page.tsx` | **New** |
| `app/admin/**` | **New** — overview, enrollments, payments, certificates, projects, team |
| `app/dashboard/**` | **New** — staff view of their projects and tasks |
| `components/dashboard/**` | **New** — shared dashboard UI |
| `proxy.ts` | Checks `/admin` and `/dashboard` sessions with the standalone API |
| `proxy.ts` | Checks dashboard sessions with the standalone API |
| `package.json` | Prisma remains while dashboard reads/actions migrate; NextAuth was removed |

Nothing on the public site was removed. The hardcoded arrays in
`app/trainings/page.tsx`, `app/projects/page.tsx` and `app/services/data.ts`
still render the site exactly as before — the DB now holds the same content, so
you can switch those pages over one at a time whenever you're ready.

---

## The one behaviour change worth knowing

Enrollment submissions are saved before email delivery, so if an email fails
the application is retained and the team can follow up.

Now the application is written to Postgres first. If the email then fails, the
applicant is told they're registered and you'll follow up, the failure is stored
on the row, and `/admin` shows a red banner counting them. Nothing gets lost.

---

## Next steps, when you want them

1. **Point the public pages at the DB** — `/projects`, `/services` and
   `/trainings` can read from Prisma instead of their arrays. The data is
   already seeded and shaped identically.
2. **Contact form → `ContactMessage`** — the table exists; the form just needs an
   API route like the enrollment one.
3. **Invoices** — `Invoice` / `InvoiceItem` are modelled and ready for a
   generate-PDF screen.
4. **Migrations instead of `db push`** — once you're live, switch to
   `npx prisma migrate dev --name init` so schema changes are versioned in git.
