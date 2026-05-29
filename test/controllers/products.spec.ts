import Fastify, { type FastifyInstance } from 'fastify'
import {
  type ZodTypeProvider,
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import {
  createProduct,
  getAllProducts,
  getProduct,
  removeProduct,
  updateStock,
} from '#services/products'
import type { DataSource } from 'typeorm'
import { productsRoutes } from '#routes/products'

vi.mock('#services/products', () => ({
  createProduct: vi.fn(),
  getAllProducts: vi.fn(),
  getProduct: vi.fn(),
  removeProduct: vi.fn(),
  updateStock: vi.fn(),
}))

describe('Products Endpoints', () => {
  let app: FastifyInstance

  const product = {
    id: '1',
    name: 'Sample Product',
    stock: 500,
    categories: [{ id: '1', name: 'Sample Category' }],
  }

  beforeEach(async () => {
    app = Fastify({
      ajv: { customOptions: { strict: false } },
    }).withTypeProvider<ZodTypeProvider>()

    const dataSource = {
      getRepository: vi.fn(),
    } as unknown as DataSource

    app.decorate('db', dataSource)
    app.setSerializerCompiler(serializerCompiler)
    app.setValidatorCompiler(validatorCompiler)
    app.register(productsRoutes, { prefix: '/products' })
  })

  test('GET /products - Gets a list of paginated products', async () => {
    vi.mocked(getAllProducts).mockReturnValue(
      vi.fn().mockResolvedValue({
        data: [product],
        total: 1,
        pages: 1,
      }),
    )

    const response = await app.inject({
      method: 'GET',
      url: '/products',
      query: { page: '2', limit: '20' },
    })

    expect(response.statusCode).toBe(200)

    const body = JSON.parse(response.body) as Record<string, unknown>
    expect(Object.keys(body).length).toBe(3)
    expect(body).toHaveProperty('message')
  })

  test('GET /products/:id - Gets a single product', async () => {
    vi.mocked(getProduct).mockReturnValue(vi.fn().mockResolvedValue(product))
    const id = crypto.randomUUID()

    const result = await app.inject({
      method: 'GET',
      url: `/products/${id}`,
    })

    const { data } = JSON.parse(result.body)

    expect(result.statusCode).toBe(200)
    expect(data.id).toBe('1')
  })

  test('POST /products - Creates a product successfully', async () => {
    vi.mocked(createProduct).mockReturnValue(vi.fn().mockResolvedValue(product))

    const result = await app.inject({
      method: 'POST',
      url: '/products',
      payload: {
        name: 'Sample Product',
        stock: 200,
        categories: ['Sample Category'],
      },
    })

    expect(result.statusCode).toBe(201)
  })

  test('PATCH - /products/:id - Supplies stock to a product', async () => {
    vi.mocked(updateStock).mockReturnValue(
      vi.fn().mockResolvedValue({
        ...product,
        stock: product.stock + 1,
      }),
    )
    const id = crypto.randomUUID()

    const result = await app.inject({
      method: 'PATCH',
      url: `/products/${id}/supply`,
      payload: { stock: 1 },
    })

    expect(result.statusCode).toBe(200)

    const { data } = JSON.parse(result.body)
    expect(data.stock).toBe(501)
  })

  test('DELETE - /products/:id - Removes a product successfully', async () => {
    vi.mocked(removeProduct).mockReturnValue(vi.fn().mockResolvedValue(true))
    const id = crypto.randomUUID()

    const result = await app.inject({
      method: 'DELETE',
      url: `/products/${id}`,
    })

    expect(result.statusCode).toBe(200)
  })

  test('DELETE - /products/:id - Fails to remove a product', async () => {
    vi.mocked(removeProduct).mockReturnValue(vi.fn().mockResolvedValue(false))
    const id = crypto.randomUUID()

    const result = await app.inject({
      method: 'DELETE',
      url: `/products/${id}`,
    })

    expect(result.statusCode).toBe(400)
  })
})
