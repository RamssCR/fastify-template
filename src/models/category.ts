import { Column, Entity, JoinTable, ManyToMany } from 'typeorm'
import { BaseEntity } from './base.ts'
import type { Product } from './product.ts'

@Entity('categories')
export class Category extends BaseEntity {
  @Column({ type: 'varchar', unique: true })
  name: string

  @ManyToMany('products', (product: Product) => product.categories)
  @JoinTable()
  products: Product[]
}
