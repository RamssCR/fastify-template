import type { Repository, UpdateResult } from 'typeorm'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import {
  createProduct,
  getAllProducts,
  getProduct,
  removeProduct,
  updateStock,
} from '#services/products'
import type { Category } from '#models/category'
import type { Product } from '#models/product'

let productsRepository: Repository<Product>
let categoryRepository: Repository<Category>

const productId = crypto.randomUUID()
const mockCategories = [
  { id: crypto.randomUUID(), name: 'Sample Category 1' },
  { id: crypto.randomUUID(), name: 'Sample Category 2' },
]

const mockProduct = {
  id: productId,
  name: 'Sample Product',
  stock: 220,
  categories: mockCategories,
}

beforeEach(() => {
  productsRepository = {
    findAndCount: vi.fn().mockResolvedValue([[mockProduct], 1]),
    findOne: vi.fn().mockResolvedValue(mockProduct),
    findOneOrFail: vi.fn().mockResolvedValue(mockProduct),
    create: vi.fn().mockReturnValue(mockProduct),
    save: vi.fn().mockResolvedValue(mockProduct),
    softDelete: vi.fn().mockResolvedValue({ affected: 1 }),
  } as unknown as Repository<Product>

  categoryRepository = {
    find: vi.fn().mockResolvedValue(mockCategories),
  } as unknown as Repository<Category>
})

describe('Products Entity Queries', () => {
  test('gets all products (paginated)', async () => {
    const products = await getAllProducts(productsRepository)({
      limit: 10,
      page: 1,
      offset: 0,
    })
    expect(Object.keys(products).length).toBe(3)
    expect(products.total).toBe(1)
  })

  test('gets a single product', async () => {
    const product = await getProduct(productsRepository)(productId)
    expect(product).not.toBeUndefined()
    expect(product.categories.length).toBe(2)
  })

  test('returns a product if it already exists', async () => {
    const mockPayload = {
      name: mockProduct.name,
      stock: mockProduct.stock,
      categories: ['Sample Category 1', 'Sample Category 2'],
    }
    const product = await createProduct([
      productsRepository,
      categoryRepository,
    ])(mockPayload)

    expect(product.categories.length).toBe(2)
  })

  test('creates a product successfully', async () => {
    vi.spyOn(productsRepository, 'findOne')
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(mockProduct as Product)

    const mockPayload = {
      name: 'New Product',
      stock: 100,
      categories: ['Sample Category 1', 'Sample Category 2'],
    }

    const product = await createProduct([
      productsRepository,
      categoryRepository,
    ])(mockPayload)

    expect(product).toEqual(mockProduct)
  })

  test('supplies stock to a product', async () => {
    vi.spyOn(productsRepository, 'save').mockResolvedValue({
      ...mockProduct,
      stock: mockProduct.stock + 1,
    } as Product)

    const product = await updateStock(productsRepository)(productId, {
      stock: 1,
    })
    expect(product.stock).toBe(221)
  })

  test('successfully (soft) deletes a product', async () => {
    const isProductSoftDeleted =
      await removeProduct(productsRepository)(productId)
    expect(isProductSoftDeleted).toBeTruthy()
  })

  test('does not (soft) delete a product', async () => {
    vi.spyOn(productsRepository, 'softDelete').mockResolvedValue({
      affected: 0,
    } as UpdateResult)

    const isProductSoftDeleted =
      await removeProduct(productsRepository)(productId)
    expect(isProductSoftDeleted).toBeFalsy()
  })
})

describe('Products Entity Queries: Error Handling', () => {
  test('fails product creation if no given category exists', async () => {
    vi.spyOn(productsRepository, 'findOne').mockResolvedValue(null)
    vi.spyOn(categoryRepository, 'find').mockResolvedValue([])

    const mockPayload = {
      name: mockProduct.name,
      stock: mockProduct.stock,
      categories: ['Sample Category 1', 'Sample Category 2'],
    }

    await expect(
      createProduct([productsRepository, categoryRepository])(mockPayload),
    ).rejects.toThrow(
      'No category (or categories) exists with the provided name',
    )
  })

  test('fails if one or more categories exists in the database', async () => {
    vi.spyOn(productsRepository, 'findOne').mockResolvedValue(null)
    vi.spyOn(categoryRepository, 'find').mockResolvedValue([
      { id: '', name: 'Sample Category 1' },
    ] as Category[])

    const mockPayload = {
      name: mockProduct.name,
      stock: mockProduct.stock,
      categories: ['Sample Category 1', 'Sample Category 33'],
    }

    await expect(
      createProduct([productsRepository, categoryRepository])(mockPayload),
    ).rejects.toThrow('Some of the given categories were not found')
  })
})
