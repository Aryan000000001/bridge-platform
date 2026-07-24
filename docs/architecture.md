# BRidge Architecture Foundation

This document outlines the initial repository structure and technical standards for the BRidge platform.

## Principles

- Monorepo-first delivery with pnpm and Turborepo
- Clear separation between apps, backend, shared packages, and infrastructure
- Production-ready structure that supports scaling to millions of users
- Environment-driven configuration from the start
- Containerized local development and deployment readiness

## Planned Boundaries

- Apps: frontend surfaces for customer, provider, and admin experiences
- Backend: domain services and APIs implemented with NestJS
- Packages: reusable UI, API clients, shared types, utilities, and validation
- Database: Prisma schema and migration tooling
- Infrastructure: deployment and platform configuration
