import { DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USER } from './environment'
import { join, resolve } from 'node:path'
import { DataSource } from 'typeorm'
import { fileURLToPath } from 'node:url'

const src = resolve(join(fileURLToPath(import.meta.url), '..', '..'))

export default new DataSource({
  type: 'postgres',
  host: DB_HOST,
  port: DB_PORT,
  username: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  synchronize: true,
  logging: true,
  entities: [`${src}/models/*.{js,ts}`],
})
