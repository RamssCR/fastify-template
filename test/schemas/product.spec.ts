import { describe, expect, test } from 'vitest'
import { product } from '#schemas/product'

describe('Schema Validation: Product', () => {
  test('successfully parses a payload object with all properties', () => {
    const parsed = product.safeParse({
      name: 'Fresh Apple',
      stock: 500,
      categories: ['fruits'],
    })
    expect(parsed.success).toBeTruthy()
  })

  test('fails if a property does not match proper validations', () => {
    const parsed = product.safeParse({
      name: null,
      stock: 'none',
      categories: 'whatever',
    })
    expect(parsed.success).toBeFalsy()
  })
})
