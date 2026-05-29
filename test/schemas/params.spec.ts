import { describe, expect, test } from 'vitest'
import { params } from '#schemas/params'

describe('Schema Validation: Params', () => {
  test('successfully parses an object with an ID', () => {
    const parsed = params.safeParse({ id: crypto.randomUUID() })
    expect(parsed.success).toBeTruthy()
  })

  test('fails if the id does not match proper validation', () => {
    const parsed = params.safeParse({ id: 2 })
    expect(parsed.success).toBeFalsy()
  })
})
