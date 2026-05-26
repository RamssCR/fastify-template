import { Column, Entity, ManyToMany, OneToOne } from 'typeorm'
import { BaseEntity } from './base.ts'
import type { Category } from './category.ts'
import type { Inventory } from './inventory.ts'

@Entity('products')
export class Product extends BaseEntity {
  @Column({ type: 'varchar', unique: true })
  name: string

  @ManyToMany('categories', (category: Category) => category.products)
  categories: Category[]

  @OneToOne('inventories', (inventory: Inventory) => inventory.product)
  inventory: Inventory
}
