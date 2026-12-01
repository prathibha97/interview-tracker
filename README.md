# Stagebook

A personal recruitment-workflow project built with Next.js, TypeScript, Prisma and PostgreSQL. It brings candidate records, open positions, interviews, feedback and configurable hiring stages into one application.

## Project scope

The source includes:

- Candidate creation, updates, status changes and notes.
- Position management and configurable workflows/stages.
- Interview scheduling, interviewer assignment and status updates.
- Feedback records, ratings, recommendations and skill assessments.
- Dashboard/reporting pages and user/settings screens.
- NextAuth authentication with credentials and Google/GitHub provider configuration.
- Email notification integration using Resend.

This describes the implemented source modules; it does not assert that every workflow or deployment has been verified end to end. The interface uses an action-focused Hiring desk, position pipelines, and interview briefs.

## Stack

- Next.js 16.4, React 19.3 and TypeScript 6.0.
- Prisma 7.10 with the PostgreSQL driver adapter.
- NextAuth v5 beta and the Prisma adapter.
- Tailwind CSS, Radix UI components, React Hook Form and Zod.
- Recharts for reporting interfaces; Resend for email.

## Local setup

Requirements: Node.js 24 or later, Yarn Classic (the repository declares Yarn 1.22.22), PostgreSQL and development credentials for the integrations you enable. Docker Compose is available for the local database.

```sh
git clone https://github.com/prathibha97/interview-tracker.git
cd interview-tracker
```

Create a development `.env` in the project root with your own values:

```dotenv
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/recruitment
DATABASE_URL_DIRECT=postgresql://postgres:postgres@localhost:5432/recruitment
AUTH_SECRET=replace_with_your_own_development_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
RESEND_API_KEY=
EMAIL_FROM=
```

The database examples match Compose's local development defaults. Keep actual credentials out of version control. Configure valid OAuth callbacks and your own Resend sender before testing those integrations. Credentials login also checks email verification.

Start PostgreSQL, install dependencies, and apply migrations to your development database:

```sh
docker compose up -d postgres
yarn install
yarn prisma migrate deploy
yarn dev
```

Wait for PostgreSQL to be healthy before applying migrations. The install script generates the Prisma client. Open [localhost:3000](http://localhost:3000); the login page is `/login`.

The repository includes seed/reset scripts. Review their effects before running them against a database; `db:reset` resets database contents.

## Structure

- `app/` — authentication pages, dashboard routes and auth API handler.
- `actions/` — server actions for recruitment workflows and settings.
- `data/` — data access functions.
- `prisma/` — schema, migrations and seed script.
- `components/` — forms, tables, reports and shared UI.
- `lib/` — database, mail, validation and authentication utilities.

## Development status

Focused tests cover missing panel feedback, credential validation, table rendering, and calendar rendering. The redesign was verified locally against an isolated PostgreSQL database; OAuth, email delivery and deployment still require your integration credentials and separate verification. Existing authorization rules need a dedicated review before a public multi-user launch.

```sh
yarn typecheck
yarn lint
yarn test
yarn build
```

## Interface behavior

The Hiring desk derives follow-ups from live records. It shows incomplete panel feedback and active candidates with an active position but no scheduled/completed interview. Managers see the team queue; other users see interviews assigned to them. Canceled and no-show interviews do not prevent a new scheduling task. Terminal, inactive and archived candidates are excluded.

Position pipelines group active candidates by their latest scheduled/completed interview for that position, using the configured workflow stages. They do not store or advance a separate candidate-stage field. Previous workflow stages remain visible in a separate group. Scheduling an interview updates the derived pipeline.

The Hiring desk and interview brief explicitly display UTC. Scheduling controls use the browser's local date/time; dates are stored as timestamps. No arbitrary company timezone is inferred.

The landing page's sample records are labeled as illustrative. They are not live records or customer claims. This is an original personal project by Prathibha.

## Dependency upgrade notes

Packages are pinned to resolved releases and the Yarn Classic lockfile is retained. Prisma uses the newest stable 7.x release instead of the 8.x release candidate currently tagged `latest`. NextAuth remains on its v5 beta line because the application uses v5 APIs. TypeScript 6.0.3 and ESLint 9.39.5 are the newest versions within the installed lint plugins' declared peer ranges; TypeScript 7 and ESLint 10 are deferred until those peers support them. React Spinners uses its maintained `latest` tag, 0.17.1; an old 1.0.0 package targets React 14/15.

Prisma connection URLs now live in `prisma.config.ts`; runtime connections use `@prisma/adapter-pg`. The seed script uses that same adapter. No database schema migration is required for the redesign. The install script generates the client; it does not run migrations or seed/reset data.

Next.js request interception is now in `proxy.ts`. ESLint uses its native flat configuration and runs independently of `next build`. Native font stacks avoid build-time font downloads.
