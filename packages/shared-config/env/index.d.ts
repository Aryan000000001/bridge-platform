export interface BridgeEnvironment {
  nodeEnv: string;
  port: number;
  apiPort: number;
  databaseUrl: string;
  redisUrl: string;
  s3Endpoint: string;
  s3AccessKeyId: string;
  s3SecretAccessKey: string;
  s3Bucket: string;
  s3Region: string;
  publicApiUrl: string;
  publicAppName: string;
}

export const env: BridgeEnvironment;
