import { In, type MigrationInterface, type QueryRunner } from 'typeorm'
import categories from '../seeders/categories.json' with { type: 'json' }

export class SeedCategoriesTable1779815364805 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.manager.insert('categories', categories)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const names = categories.map(({ name }) => name)

    await queryRunner.manager.delete('categories', {
      name: In(names),
    })
  }
}
