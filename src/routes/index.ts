import type { FastifyInstance } from 'fastify'
import { productsRoutes } from './products'

export const routes = async (
  fastify: FastifyInstance,
  _options: Record<never, never>,
) => {
  await fastify.register(productsRoutes, { prefix: '/products' })
}
