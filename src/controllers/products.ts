import type { FastifyReply, FastifyRequest } from 'fastify'
import {
  createProduct,
  getAllProducts,
  getProduct,
  removeProduct,
  updateStock,
} from '#services/products'
import { Category } from '#models/category'
import type { Pagination } from '#schemas/pagination'
import type { Params } from '#schemas/params'
import { Product } from '#models/product'
import type { Product as ProductSchema } from '#schemas/product'
import status from 'http-status'

export const findAll = async (
  request: FastifyRequest<{ Querystring: Pagination }>,
  _reply: FastifyReply,
) => {
  const pagination = request.query
  const repository = request.server.db.getRepository(Product)
  const products = await getAllProducts(repository)(pagination)

  return {
    success: true,
    message: 'products found successfully',
    data: products,
  }
}

export const findOne = async (
  request: FastifyRequest<{ Params: Params }>,
  _reply: FastifyReply,
) => {
  const { id } = request.params
  const repository = request.server.db.getRepository(Product)
  const product = await getProduct(repository)(id)

  return {
    success: true,
    message: 'product found successfully',
    data: product,
  }
}

export const create = async (
  request: FastifyRequest<{ Body: ProductSchema }>,
  reply: FastifyReply,
) => {
  const data = request.body
  const productRepository = request.server.db.getRepository(Product)
  const categoryRepository = request.server.db.getRepository(Category)
  const product = await createProduct([productRepository, categoryRepository])(
    data,
  )

  return reply.status(status.CREATED).send({
    success: true,
    message: 'product created successfully',
    data: product,
  })
}

export const update = async (
  request: FastifyRequest<{
    Body: Pick<ProductSchema, 'stock'>
    Params: Params
  }>,
  _reply: FastifyReply,
) => {
  const { id } = request.params
  const { stock } = request.body
  const repository = request.server.db.getRepository(Product)
  const product = await updateStock(repository)(id, { stock })

  return {
    success: true,
    message: 'product updated successfully',
    data: product,
  }
}

export const remove = async (
  request: FastifyRequest<{ Params: Params }>,
  reply: FastifyReply,
) => {
  const { id } = request.params
  const repository = request.server.db.getRepository(Product)
  const isDeleted = await removeProduct(repository)(id)

  if (!isDeleted)
    return reply.status(status.BAD_REQUEST).send({
      success: false,
      message: 'an error occurred while deleting the product: Invalid ID',
      data: null,
    })

  return {
    success: true,
    message: 'product deleted successfully',
    data: null,
  }
}
