const { config } = require('dotenv');

config();

exports.env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 3000),
  apiPort: Number(process.env.API_PORT ?? 4000),
  databaseUrl: process.env.DATABASE_URL ?? 'postgresql://bridge:bridge@localhost:5432/bridge',
  redisUrl: process.env.REDIS_URL ?? 'redis://localhost:6379',
  s3Endpoint: process.env.S3_ENDPOINT ?? 'http://localhost:9000',
  s3AccessKeyId: process.env.S3_ACCESS_KEY_ID ?? 'bridge',
  s3SecretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? 'bridge123',
  s3Bucket: process.env.S3_BUCKET ?? 'bridge-assets',
  s3Region: process.env.S3_REGION ?? 'us-east-1',
  publicApiUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000',
  publicAppName: process.env.NEXT_PUBLIC_APP_NAME ?? 'BRidge',
};
