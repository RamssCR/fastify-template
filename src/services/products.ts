import type { Paginated, Pagination } from '#schemas/pagination'
import type { Product } from '#models/product'
import { In, type Repository } from 'typeorm'
import type { Product as ProductSchema } from '#schemas/product'
import type { Category } from '#models/category'

export const getAllProducts =
  (repository: Repository<Product>) =>
  async ({ limit, offset }: Pagination): Promise<Paginated<Product>> => {
    const [products, total] = await repository.findAndCount({
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
      relations: { categories: true },
    })

    return {
      data: products,
      total,
      pages: Math.ceil(total / limit),
    }
  }

export const getProduct =
  (repository: Repository<Product>) =>
  (id: string): Promise<Product> =>
    repository.findOneOrFail({
      where: { id },
      relations: { categories: true },
    })

export const createProduct =
  ([productRepository, categoryRepository]: [
    Repository<Product>,
    Repository<Category>,
  ]) =>
  async ({
    categories: categoryNames,
    ...data
  }: ProductSchema): Promise<Product> => {
    const fallback = await productRepository.findOne({
      where: { name: data.name },
      relations: { categories: true },
    })
    if (fallback) return fallback

    const categories = await categoryRepository.find({
      where: { name: In(categoryNames) },
    })

    if (categories.length === 0)
      throw new Error(
        'No category (or categories) exists with the provided name',
      )

    if (categories.length !== categoryNames.length)
      throw new Error('Some of the given categories were not found')

    const product = productRepository.create({
      ...data,
      categories,
    })

    return await productRepository.save(product)
  }

export const updateStock =
  (repository: Repository<Product>) =>
  async (
    id: string,
    { stock }: Pick<ProductSchema, 'stock'>,
  ): Promise<Product> => {
    const product = await repository.findOneOrFail({
      where: { id },
      relations: { categories: true },
    })
    product.stock += stock

    return await repository.save(product)
  }

export const removeProduct =
  (repository: Repository<Product>) =>
  async (id: string): Promise<boolean> => {
    const { affected } = await repository.softDelete(id)
    return affected !== 0
  }
