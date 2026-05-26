import 'reflect-metadata'
import {
  DB_HOST,
  DB_NAME,
  DB_PASSWORD,
  DB_PORT,
  DB_USER,
  NODE_ENV,
} from '#config/environment'
import { DataSource } from 'typeorm'
import { Category } from '#models/category'
import { Inventory } from '#models/inventory'
import { Product } from '#models/product'
import { Session } from '#models/session'
import { User } from '#models/user'
import fp from 'fastify-plugin'

export const typeorm = fp(async (fastify, _options) => {
  const dataSource = new DataSource({
    type: 'postgres',
    host: DB_HOST,
    port: DB_PORT,
    username: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    synchronize: false,
    logging: NODE_ENV === 'development',
    entities: [Category, Inventory, Product, Session, User],
  })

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
