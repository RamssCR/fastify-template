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
  DB_NAME: z.string(),
  DB_PORT: z.coerce.number().int().positive().default(5432),
  DB_HOST: z.string().default('localhost'),
  DB_USER: z.string(),
  DB_PASSWORD: z.string(),
  JWT_SECRET_KEY: z.string(),
  JWT_SECRET_EXPIRES: z.enum(['15m', '30m', '45m', '1d']).default('1d'),
  JWT_REFRESH_KEY: z.string(),
  JWT_REFRESH_EXPIRES: z
    .enum(['2d', '4d', '5d', '7d', '15d', '30d'])
    .default('7d'),
})

export type Env = z.infer<typeof env>
