import { z } from 'zod'

export const pagination = z
  .object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().default(10),
  })
  .transform(({ page, limit }) => ({
    page,
    limit,
    offset: (page - 1) * limit,
  }))

export type Pagination = z.infer<typeof pagination>

export type Paginated<T> = {
  data: T[]
  total: number
  pages: number
}
