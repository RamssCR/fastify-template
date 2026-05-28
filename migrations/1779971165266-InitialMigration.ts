import type { MigrationInterface, QueryRunner } from 'typeorm'

export class InitialMigration1779971165266 implements MigrationInterface {
  name = 'InitialMigration1779971165266'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "categories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP WITH TIME ZONE, "name" character varying NOT NULL, CONSTRAINT "UQ_8b0be371d28245da6e4f4b61878" UNIQUE ("name"), CONSTRAINT "PK_24dbc6126a28ff948da33e97d3b" PRIMARY KEY ("id"))`,
    )
    await queryRunner.query(
      `CREATE TABLE "products" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP WITH TIME ZONE, "name" character varying NOT NULL, "stock" integer NOT NULL, CONSTRAINT "UQ_4c9fb58de893725258746385e16" UNIQUE ("name"), CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY ("id"))`,
    )
    await queryRunner.query(
      `CREATE TABLE "categories_products_products" ("categoriesId" uuid NOT NULL, "productsId" uuid NOT NULL, CONSTRAINT "PK_df11914ffb834bdef013f7e660e" PRIMARY KEY ("categoriesId", "productsId"))`,
    )
    await queryRunner.query(
      `CREATE INDEX "IDX_dcbd028e554a81deb0a89cc3e8" ON "categories_products_products"  ("categoriesId") `,
    )
    await queryRunner.query(
      `CREATE INDEX "IDX_b5a4476a30f188bf0d672b985b" ON "categories_products_products"  ("productsId") `,
    )
    await queryRunner.query(
      `ALTER TABLE "categories_products_products" ADD CONSTRAINT "FK_dcbd028e554a81deb0a89cc3e8a" FOREIGN KEY ("categoriesId") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    )
    await queryRunner.query(
      `ALTER TABLE "categories_products_products" ADD CONSTRAINT "FK_b5a4476a30f188bf0d672b985b7" FOREIGN KEY ("productsId") REFERENCES "products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "categories_products_products" DROP CONSTRAINT "FK_b5a4476a30f188bf0d672b985b7"`,
    )
    await queryRunner.query(
      `ALTER TABLE "categories_products_products" DROP CONSTRAINT "FK_dcbd028e554a81deb0a89cc3e8a"`,
    )
    await queryRunner.query(
      `DROP INDEX "public"."IDX_b5a4476a30f188bf0d672b985b"`,
    )
    await queryRunner.query(
      `DROP INDEX "public"."IDX_dcbd028e554a81deb0a89cc3e8"`,
    )
    await queryRunner.query(`DROP TABLE "categories_products_products"`)
    await queryRunner.query(`DROP TABLE "products"`)
    await queryRunner.query(`DROP TABLE "categories"`)
  }
}
