import {
  ALLOWED_ORIGINS,
  LIMIT,
  NODE_ENV,
  PORT,
  S3_BUCKET,
  THROTTLE_MB_PER_SECOND,
} from '#config/environment'
import Fastify from 'fastify'
import { basename } from 'node:path'
import cors from '@fastify/cors'
import { database } from '#plugins/database'
import { fastifyS3BucketsPlugin } from 'fastify-s3-buckets'
import helmet from '@fastify/helmet'
import limiter from '@fastify/rate-limit'
import multipart from '@fastify/multipart'
import { s3Client } from '#config/storage'
import throttle from '@fastify/throttle'

export const app = Fastify({
  logger: true,
})

await app.register(throttle, {
  bytesPerSecond: THROTTLE_MB_PER_SECOND,
  streamPayloads: true,
  bufferPayloads: true,
  stringPayloads: true,
})

await app.register(cors, {
  origin: NODE_ENV === 'development' ? '*' : ALLOWED_ORIGINS,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: NODE_ENV === 'production',
})

await app.register(fastifyS3BucketsPlugin, {
  s3Client,
  buckets: [{ Bucket: S3_BUCKET, ACL: 'public-read-write' }],
})

await app.register(multipart, { limits: { files: 1 } })
await app.register(database)
await app.register(helmet, { global: true })
await app.register(limiter, {
  max: LIMIT,
  timeWindow: 30 * 1000,
})

app.get('/health', () => {
  return {
    status: 'OK',
    date: new Date(),
    uptime: process.uptime(),
  }
})

if (
  basename(import.meta.url) === basename(process.argv[1]) &&
  NODE_ENV !== 'test'
) {
  try {
    await app.listen({ port: PORT })
  } catch (error) {
    app.log.error(error)
    process.exit(1)
  }
}
