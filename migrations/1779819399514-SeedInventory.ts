import type { MigrationInterface, QueryRunner } from 'typeorm'
import inventories from '../seeders/inventories.json' with { type: 'json' }

export class SeedInventory1779819399514 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.manager.insert('inventories', inventories)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.manager.deleteAll('inventories')
  }
}
