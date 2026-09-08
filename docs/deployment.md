# Deployment

BRidge is provider-neutral. Deploy the Customer Web, Provider Web, Admin Dashboard, and API as separate services, backed by managed PostgreSQL, Redis, SMTP, Stripe, and an S3-compatible object store. No cloud provider is committed in this repository.

## Production environment

Set secrets in the deployment provider's secret manager; do not commit a `.env` file. Templates are available in [`.env.example`](../.env.example), [`backend/.env.example`](../backend/.env.example), and each app's `.env.example`.

Backend variables required in production:

- `NODE_ENV=production`, `PORT`, `DATABASE_URL`, and `REDIS_URL`
- `JWT_SECRET` (unique, at least 32 characters), `JWT_EXPIRES_IN`, and `JWT_REFRESH_EXPIRES_DAYS`
- `APP_URL` (the customer application), `CORS_ORIGINS` (comma-separated exact Customer, Provider, and Admin origins), `COOKIE_DOMAIN`, and `COOKIE_SAME_SITE`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, and `SMTP_FROM`
- `SMS_PROVIDER=twilio`, `SMS_ACCOUNT_SID`, `SMS_AUTH_TOKEN`, and `SMS_FROM` for phone verification. The configured Twilio sender must be approved for the target countries.
- `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`
- `S3_ENDPOINT`, `S3_BUCKET`, `S3_REGION`, `S3_ACCESS_KEY_ID`, and `S3_SECRET_ACCESS_KEY` when enabling user-supplied media. The current models store externally hosted media URLs; use a private bucket plus application-issued uploads or a controlled public delivery domain. Do not place storage credentials in a frontend variable.

Each Next.js deployment needs only public build-time settings:

- Customer: `NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_API_URL`
- Provider: `NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_API_URL`
- Admin: `NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_API_URL`

Use HTTPS for every production value. If applications and API are on different sites, set `COOKIE_SAME_SITE=none`; this requires HTTPS and the backend automatically marks refresh cookies secure in production. Prefer common subdomains and `lax` cookies where possible.

## Release procedure

1. Configure the managed PostgreSQL connection with TLS and take a backup.
2. Populate backend and per-app environment values in the target provider. Set `CORS_ORIGINS` to exact origins only—never `*` when credentials are enabled.
3. Install dependencies using `pnpm install --frozen-lockfile` and validate the schema with `pnpm --filter @bridge/database exec prisma validate`.
4. Run migrations once, as a release job before starting application replicas: `pnpm --filter @bridge/database exec prisma migrate deploy`. Do not use `prisma db push` in production.
5. Build all services with `pnpm turbo run build`.
6. Start the API with `pnpm --filter @bridge/backend start:prod`; `docker/Dockerfile.backend` provides a production image and checks `/health/live`.
7. Deploy each Next.js app with its own production public URL and the same `NEXT_PUBLIC_API_URL` pointing to the HTTPS API.
8. Configure the load balancer readiness probe as `GET /health`; use `GET /health/live` for liveness. Both endpoints are unauthenticated and intentionally disclose no secrets.
9. Configure the Stripe webhook to the API's payment webhook endpoint and verify it with `STRIPE_WEBHOOK_SECRET`.
10. Smoke-test login, refresh/logout, API CORS from all three origins, payment webhook verification, SMTP delivery, database connectivity, and the health endpoints.

## CI and operational notes

GitHub Actions runs lint, type checks, Prisma schema validation, and a full production build on pull requests and `main`. CI intentionally does not run migrations because it has no production credentials.

The backend fails startup in production when its database URL, strong JWT secret, customer application URL, or explicit origin allowlist is missing. SMTP also fails closed in production; the console email provider is development/test only. Application logs are emitted through Nest's logger and unexpected errors return a generic 500 response.
