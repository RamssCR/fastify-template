import { describe, expect, test } from 'vitest'
import { pagination } from '#schemas/pagination'

describe('Schema Validation: Pagination', () => {
  test('successfully parses an object with default parameters', () => {
    const parsed = pagination.safeParse({})
    expect(parsed.success).toBeTruthy()

    if (parsed.success) {
      expect(parsed.data).toHaveProperty('offset')
    }
  })

  test('successfully parses an object with all parameters', () => {
    const parsed = pagination.safeParse({
      page: 2,
      limit: 20,
    })

    expect(parsed.success).toBeTruthy()

    if (parsed.success) {
      const { offset } = parsed.data
      expect(offset).toBe(20)
    }
  })

  test('fails if a property does not match proper validations', () => {
    const parsed = pagination.safeParse({ page: -1, limit: 'undefined' })
    expect(parsed.success).toBeFalsy()
  })
})
