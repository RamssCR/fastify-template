import { afterEach, vi } from 'vitest'

afterEach(() => {
  vi.clearAllMocks()
  vi.resetModules()
  vi.useRealTimers()
})

vi.stubEnv('NODE_ENV', 'test')
vi.stubEnv('PORT', '2001')
vi.stubEnv('DB_NAME', 'testing-database')
vi.stubEnv('DB_USER', 'testing-username')
vi.stubEnv('DB_PASSWORD', 'testing-password')
