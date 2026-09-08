import { env } from '@bridge/shared-config/env';

const isProduction = env.nodeEnv === 'production';
const required = (name: string, fallback?: string) => {
  const value = process.env[name] ?? fallback;
  if (!value && isProduction) throw new Error(`${name} must be configured in production`);
  return value ?? '';
};
const jwtSecret = required('JWT_SECRET', 'development-only-change-me');
if (isProduction && (jwtSecret.length < 32 || /development|replace|change-me/i.test(jwtSecret)))
  throw new Error('JWT_SECRET must be a unique secret of at least 32 characters in production');
const appUrl = required('APP_URL', 'http://localhost:3000');
const allowedOrigins = required('CORS_ORIGINS', appUrl)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
for (const origin of allowedOrigins) {
  try {
    new globalThis.URL(origin);
  } catch {
    throw new Error('CORS_ORIGINS must contain valid absolute URLs');
  }
}
if (isProduction && allowedOrigins.includes('*'))
  throw new Error('CORS_ORIGINS cannot contain * in production');
if (isProduction && !process.env.DATABASE_URL)
  throw new Error('DATABASE_URL must be configured in production');
const smsProvider = process.env.SMS_PROVIDER?.toLowerCase();
if (smsProvider && smsProvider !== 'twilio')
  throw new Error('SMS_PROVIDER must be twilio when configured');
if (
  isProduction &&
  (!smsProvider ||
    !process.env.SMS_ACCOUNT_SID ||
    !process.env.SMS_AUTH_TOKEN ||
    !process.env.SMS_FROM)
)
  throw new Error(
    'SMS_PROVIDER, SMS_ACCOUNT_SID, SMS_AUTH_TOKEN, and SMS_FROM must be configured in production',
  );
const cookieSameSite = process.env.COOKIE_SAME_SITE ?? 'lax';
if (!['lax', 'strict', 'none'].includes(cookieSameSite))
  throw new Error('COOKIE_SAME_SITE must be lax, strict, or none');

export const appConfig = {
  env: env.nodeEnv,
  port: env.apiPort,
  jwtSecret,
  jwtAccessExpiresIn: process.env.JWT_EXPIRES_IN ?? '15m',
  jwtRefreshExpiresInDays: Number(process.env.JWT_REFRESH_EXPIRES_DAYS ?? 30),
  appUrl,
  allowedOrigins,
  cookieDomain: process.env.COOKIE_DOMAIN,
  cookieSameSite: cookieSameSite as 'lax' | 'strict' | 'none',
  isProduction,
  logLevel: process.env.LOG_LEVEL ?? (isProduction ? 'warn' : 'debug'),
  smsProvider,
  smsAccountSid: process.env.SMS_ACCOUNT_SID,
  smsAuthToken: process.env.SMS_AUTH_TOKEN,
  smsFrom: process.env.SMS_FROM,
};
