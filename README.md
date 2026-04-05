# storefront-backend

This is my Storefront Backend project.
Tech stack: Node.js, Express, TypeScript, PostgreSQL, JWT, bcrypt, db-migrate.

## Ports

- Backend: 3000
- PostgreSQL: 5432

## Before you start

- Node.js 18 or newer
- npm
- Local PostgreSQL server

## Install

```bash
npm install
```

## Environment variables

Create a file named `.env` in project root.
You can copy from `.env.example`.

Use these values (or your own values):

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

`.env` is in `.gitignore`, so it will not be pushed.

## Database setup

Create the two databases:

```sql
CREATE DATABASE storefront_dev;
CREATE DATABASE storefront_test;
```

Make sure the PostgreSQL user has access to both.

## Run migrations

For dev database:

```bash
npm run migrate-up
```

For test database:

```bash
npm run migrate-up:test
```

Rollback one migration if needed:

```bash
npm run migrate-down
```

## Run the API

Development:

```bash
npm run dev
```

Production build:

```bash
npm run build
npm start
```

Base URL: `http://localhost:3000`

## Run tests

After test migrations are applied:

```bash
npm test
```

## Scripts

- `npm run dev`
- `npm run build`
- `npm start`
- `npm test`
- `npm run migrate-up`
- `npm run migrate-up:test`
- `npm run migrate-down`

## Route groups

- `/users`
- `/products`
- `/orders`

Full route list and DB schema are in `REQUIREMENTS.md`.
