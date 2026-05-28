import { In, type MigrationInterface, type QueryRunner } from 'typeorm'
import products from '../seeders/products.json' with { type: 'json' }

export class SeedProducts1779971412999 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.manager.insert('products', products)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const names = products.map(({ name }) => name)

    await queryRunner.manager.delete('products', {
      name: In(names),
    })
  }
}
