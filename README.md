# TypeFlow

A typing test and certificate platform where the server, not the browser, calculates the score.

**Status: pre-launch.** There is no public demo yet, and payments run only in Razorpay Test Mode. What is left before launch is listed in [docs/LAUNCH_CHECKLIST.md](docs/LAUNCH_CHECKLIST.md).

![TypeFlow typing test with live speed and accuracy](docs/images/typeflow-test.webp)

_Screenshot from a local run with a sample passage._

## What I built and why

A typing certificate is only useful if the score is hard to fake and anyone can check it. So the browser records keystrokes, the server rebuilds the typed text from that record and calculates the result, and every certificate has a public verification page.

- **Typing tests** in English, Hindi and code, with key-by-key analysis and targeted practice.
- **Certificates:** a 5-minute test with at least 30 net WPM and 90% accuracy, issued as a paid PDF with a QR code.
- **Pro subscriptions** billed through Razorpay.
- **Hiring assessments:** organisations invite candidates by link, with role-based access for their team.

One number: **102 test files** (unit, integration and end-to-end), counted on 31 December 2026.

## Architecture

```mermaid
flowchart LR
    B[Browser<br/>typing engine] -- keystroke trace --> A[Next.js server<br/>routes and actions]
    A --> S[Services<br/>scoring, billing, certificates]
    S --> D[(PostgreSQL<br/>via Prisma)]
    S --> R[(Redis<br/>rate limits)]
    S --> F[Supabase<br/>auth and PDF storage]
    S <--> P[Razorpay<br/>orders and webhooks]
    V[Anyone with the QR code] --> A
```

## Design decisions

| Problem                                              | What the code does                                                                     |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
| A client can send any score                          | The server replays the keystroke trace and computes WPM and accuracy itself            |
| The same trace can be sent twice                     | A SHA-256 hash of the trace marks an exact replay as invalid                           |
| A session can be submitted by someone else, or again | Each session has a random token and moves through states inside a database transaction |
| A payment webhook can arrive more than once          | Signatures are checked with HMAC, and each event is stored under a unique key          |
| A webhook can be missed                              | A reconciliation job compares payments with Razorpay and reports what does not match   |
| A certificate can be forged                          | Each one is signed with HMAC and has a public verification page                        |
| Supabase exposes the database through a public API   | Row-level security is on for every table and the public roles have no privileges       |

These checks make cheating harder. They do not prove that a human typed the text.

More detail is in [ARCHITECTURE.md](ARCHITECTURE.md).

## Stack

Next.js 15, React 19, TypeScript, PostgreSQL, Prisma, Supabase, Redis, Razorpay, Zod, Tailwind CSS, Vitest and Playwright.

## Run the tests

You need Node.js 22 and Docker.

```bash
npm ci
npm run db:generate
npm run db:test:up        # local Postgres and Redis
npm run db:test:migrate
npm test
```

To run the app itself, copy `.env.example` to `.env.local` and fill in your own local or test values. Development never uses production data; the app refuses to run if it is pointed there.

GitHub Actions runs type checks, lint, format, tests with a coverage gate, a migration check, the build and end-to-end tests on every pull request to `main`.
