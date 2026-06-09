import 'reflect-metadata'
import dataSource from '#config/database'
import fp from 'fastify-plugin'

export const database = fp(async (fastify, _options) => {
  try {
    await dataSource.initialize()
    fastify.log.info('Database connected successfully via TypeORM')

    fastify.decorate('db', dataSource)
    fastify.addHook('onClose', async (instance) => {
      if (instance.db.isInitialized) {
        await instance.db.destroy()
        fastify.log.info('Database connection closed successfully')
      }
    })
  } catch (error) {
    fastify.log.error(error)
    process.exit(1)
  }
})
