import { describe, expect, test } from 'vitest'
import { env } from '#schemas/environment'

describe('Schema Validation: Environment Variables', () => {
  test('validates a payload object with default values with no errors', () => {
    const payload = {
      DB_NAME: 'testing-database',
      DB_USER: 'testing-username',
      DB_PASSWORD: 'testing-password',
    }

    const parsed = env.safeParse(payload)
    expect(parsed.success).toBeTruthy()

    if (parsed.success) {
      const { NODE_ENV } = parsed.data
      expect(NODE_ENV).toBe('development')
    }
  })

  test('validates payload object with all values with no errors', () => {
    const payload = {
      NODE_ENV: 'test',
      PORT: 3100,
      THROTTLE_MB_PER_SECOND: 10,
      ALLOWED_ORIGINS: 'http://localhost:2100,http://localhost:5000',
      LIMIT: 100,
      DB_NAME: 'testing-database',
      DB_PORT: 5432,
      DB_HOST: 'localhost',
      DB_USER: 'testing-username',
      DB_PASSWORD: 'testing-password',
    }

    const parsed = env.safeParse(payload)
    expect(parsed.success).toBeTruthy()

    if (parsed.success) {
      const { NODE_ENV, LIMIT } = parsed.data
      expect(NODE_ENV).toBe('test')
      expect(LIMIT).toBe(100)
    }
  })

  test('throws an error if a property does not match the proper validation', () => {
    const payload = {
      DB_NAME: null,
      DB_USER: 'testing-username',
      DB_PASSWORD: 'testing-password',
    }

    const parsed = env.safeParse(payload)
    expect(parsed.success).toBeFalsy()
  })
})
