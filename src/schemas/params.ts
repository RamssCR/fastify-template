import { z } from 'zod'

export const params = z.object({
  id: z.uuid(),
})

export type Params = z.infer<typeof params>
