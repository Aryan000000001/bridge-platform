# BRidge Platform

BRidge is a scalable marketplace platform composed of three product surfaces:

- Customer Platform: BRidge
- Provider Platform: Work with BRidge
- Admin Platform: BRidge Admin

## Architecture Overview

This repository is organized as a pnpm + Turborepo monorepo with:

- Apps for customer, provider, and admin experiences
- A NestJS backend service
- Shared packages for UI, API contracts, utilities, and validation
- Database and infrastructure assets for PostgreSQL, Redis, object storage, and deployment

## Repository Structure

- apps/customer-web
- apps/provider-web
- apps/admin-dashboard
- backend
- packages/ui
- packages/api-client
- packages/shared-types
- packages/shared-utils
- packages/validation
- database
- docs
- docker
- scripts
- infrastructure
- .github

## Development Setup

1. Install dependencies:
   pnpm install
2. Copy environment variables:
   cp .env.example .env
3. Link the root environment file for Prisma CLI commands:
   pnpm prepare
4. Start services:
   docker compose up -d
5. Run the workspace:
   pnpm dev

## Implemented Modules

- Customer, provider, and administrator web experiences
- Authentication with OTP verification and password-reset flows
- User, service catalog, booking, payment, review, chat, notification, and analytics APIs
- Role-based access control, Prisma migrations, and production configuration validation

## Verification

Run the full workspace checks before merging or deploying:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```
