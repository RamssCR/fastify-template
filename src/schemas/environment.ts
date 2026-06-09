import { z } from 'zod'

const ONE_MEGABYTE = 1024 * 1024

export const env = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'staging', 'production'])
    .default('development'),
  PORT: z.coerce.number().int().positive().min(0).max(65536).default(3000),
  THROTTLE_MB_PER_SECOND: z.coerce
    .number()
    .int()
    .positive()
    .transform((bytes) => bytes * ONE_MEGABYTE)
    .default(16384),
  ALLOWED_ORIGINS: z
    .string()
    .transform((value) => value.trim().split(','))
    .default(['http://localhost:3000', 'http://localhost:5173']),
  LIMIT: z.coerce.number().int().positive().default(100),
  S3_ENDPOINT: z.url(),
  S3_REGION: z.string().default('us-east-1'),
  S3_ACCESS_KEY: z.string(),
  S3_SECRET_KEY: z.string(),
  S3_BUCKET: z.string(),
  DB_NAME: z.string(),
  DB_HOST: z.string().default('localhost'),
  DB_PASSWORD: z.string(),
  DB_PORT: z.coerce.number().int().positive().default(5432),
  DB_USER: z.string().default('postgres'),
})

export type Env = z.infer<typeof env>
