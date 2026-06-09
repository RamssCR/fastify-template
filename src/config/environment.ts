import { env } from '#schemas/environment'
import { treeifyError } from 'zod'

if (process.env.NODE_ENV !== 'production') process.loadEnvFile()

const parsed = env.safeParse(process.env)

if (!parsed.success) {
  console.error(treeifyError(parsed.error)?.properties)
  process.exit(1)
}

export const {
  ALLOWED_ORIGINS,
  DB_HOST,
  DB_NAME,
  DB_PASSWORD,
  DB_PORT,
  DB_USER,
  LIMIT,
  NODE_ENV,
  PORT,
  S3_ACCESS_KEY,
  S3_BUCKET,
  S3_ENDPOINT,
  S3_REGION,
  S3_SECRET_KEY,
  THROTTLE_MB_PER_SECOND,
} = parsed.data
