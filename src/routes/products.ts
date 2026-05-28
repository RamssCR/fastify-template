import { create, findAll, findOne, remove, update } from '#controllers/products'
import type { FastifyInstance } from 'fastify'
import { pagination } from '#schemas/pagination'
import { params } from '#schemas/params'
import { product } from '#schemas/product'

export const productsRoutes = (
  fastify: FastifyInstance,
  _options: Record<never, never>,
) => {
  fastify.get('/', { schema: { querystring: pagination } }, findAll)
  fastify.get('/:id', { schema: { params } }, findOne)
  fastify.post('/', { schema: { body: product } }, create)
  fastify.patch(
    '/:id/supply',
    { schema: { body: product.pick({ stock: true }), params } },
    update,
  )
  fastify.delete('/:id', { schema: { params } }, remove)
}
