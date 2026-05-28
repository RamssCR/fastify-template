import { z } from 'zod'

export const product = z.object({
  name: z.string().min(4).max(50),
  stock: z.number().int().positive().min(1).default(1),
  categories: z.array(z.string().min(4)).min(1),
})

export type Product = z.infer<typeof product>
