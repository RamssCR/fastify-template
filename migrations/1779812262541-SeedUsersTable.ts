import { In, type MigrationInterface, type QueryRunner } from 'typeorm'
import { hash } from 'bcryptjs'
import { randomBytes } from 'node:crypto'
import { resolve } from 'node:path'
import users from '../seeders/users.json' with { type: 'json' }
import { writeFile } from 'node:fs/promises'

type User = (typeof users)[number]
type Credentials = Pick<User, 'email'> & { password: string }

const createCredentialsFile = (payload: Credentials[]): Promise<void> =>
  writeFile(
    resolve(process.cwd(), 'credentials.json'),
    JSON.stringify(payload, null, 2),
    'utf-8',
  )

export class SeedUsersTable1779812262541 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const usersWithPassword = users.map((user) => ({
      ...user,
      password: randomBytes(16).toString('hex'),
    }))

    const usersWithHashedPasswords = await Promise.all(
      usersWithPassword.map(async (user) => ({
        ...user,
        password: await hash(user.password, 12),
      })),
    )

    await queryRunner.manager.insert('users', usersWithHashedPasswords)
    await createCredentialsFile(
      usersWithPassword.map(({ email, password }) => ({
        email,
        password,
      })) satisfies Credentials[],
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const usernames = users.map(({ username }) => username)

    await queryRunner.manager.delete('users', {
      username: In(usernames),
    })
  }
}
