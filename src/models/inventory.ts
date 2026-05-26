import { Column, Entity, JoinTable, OneToOne } from 'typeorm'
import { BaseEntity } from './base.ts'
import type { Product } from './product.ts'

@Entity('inventories')
export class Inventory extends BaseEntity {
  @Column({ type: 'int' })
  stock: number

  @Column({ type: 'int' })
  lowStockThreshold: number

  @Column({ type: 'int' })
  lastRestocked: number

  @OneToOne('products', (product: Product) => product.inventory)
  @JoinTable()
  product: Product
}
