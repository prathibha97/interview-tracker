# Interview Tracker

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

This describes the implemented source modules; it does not assert that every workflow or deployment has been verified end to end. A revamp is planned.

## Stack

- Next.js 15, React 19 and TypeScript.
- Prisma 6 and PostgreSQL.
- NextAuth v5 beta and the Prisma adapter.
- Tailwind CSS, Radix UI components, React Hook Form and Zod.
- Recharts for reporting interfaces; Resend for email.

## Local setup

Requirements: Node.js, Yarn Classic (the repository declares Yarn 1.22.22), PostgreSQL and development credentials for the integrations you enable. Docker Compose is available for the local database.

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

The current package has a build script but no test script. Authentication/authorisation, notification flows, form validation and integration tests are areas for review during the revamp. This documentation update inspected source and configuration; it did not run the application, send notifications, or validate a deployed environment.

```sh
yarn build
```
