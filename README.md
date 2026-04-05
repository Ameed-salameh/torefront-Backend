# storefront-backend

Storefront Backend API using Node.js, Express, TypeScript, PostgreSQL, JWT authentication, bcrypt password hashing, and db-migrate.

## Project Ports

- Backend API: 3000 (configurable with PORT)
- PostgreSQL: 5432 (configurable with POSTGRES_PORT)

## Prerequisites

- Node.js 18+
- npm
- PostgreSQL server running locally

## 1. Install Packages

```bash
npm install
```

## 2. Create Environment Variables

Create a `.env` file in the project root using `.env.example`.

Example values:

```env
ENV=dev
PORT=3000
POSTGRES_HOST=127.0.0.1
POSTGRES_PORT=5432
POSTGRES_DB=storefront_dev
POSTGRES_TEST_DB=storefront_test
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
BCRYPT_SALT_ROUNDS=10
BCRYPT_PEPPER=supersecretpepper
TOKEN_SECRET=very_secret_jwt_key
```

Note for reviewer: `.env` is gitignored by design. The required variable names and an example configuration are documented above.

## 3. Setup and Connect Database

Create PostgreSQL databases:

```sql
CREATE DATABASE storefront_dev;
CREATE DATABASE storefront_test;
```

Ensure the user in `POSTGRES_USER` has permissions for both databases.

`database.json` is configured to read connection settings from environment variables for `dev` and `test` environments.

## 4. Run Migrations

Development DB:

```bash
npm run migrate-up
```

Test DB:

```bash
npm run migrate-up:test
```

If you need to rollback:

```bash
npm run migrate-down
```

## 5. Start API

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm run build
npm start
```

Base URL:

```text
http://localhost:3000
```

## 6. Run Tests

Before tests, ensure test database migrations have been applied.

```bash
npm test
```

## Available Scripts

- `npm run dev` - start development server with ts-node and nodemon
- `npm run build` - compile TypeScript
- `npm start` - run compiled server from dist
- `npm test` - run model and endpoint tests in test environment
- `npm run migrate-up` - run db-migrate up (dev database)
- `npm run migrate-up:test` - run db-migrate up (test database)
- `npm run migrate-down` - run db-migrate down

## Main API Route Groups

- `/users`
- `/products`
- `/orders`

Detailed route/verb mapping and schema are documented in `REQUIREMENTS.md`.
