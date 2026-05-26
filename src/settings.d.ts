import type { DataSource } from 'typeorm'

declare module 'fastify' {
  interface FastifyInstance {
    db: DataSource
  }
}
