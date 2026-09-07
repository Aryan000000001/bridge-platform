import { env } from '@bridge/shared-config/env';

export const appConfig = {
  env: env.nodeEnv,
  port: env.apiPort,
  jwtSecret: process.env.JWT_SECRET ?? 'development-only-change-me',
  jwtAccessExpiresIn: process.env.JWT_EXPIRES_IN ?? '15m',
  jwtRefreshExpiresInDays: Number(process.env.JWT_REFRESH_EXPIRES_DAYS ?? 30),
  appUrl: process.env.APP_URL ?? 'http://localhost:3000',
};
