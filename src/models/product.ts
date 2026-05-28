import { Column, Entity, ManyToMany } from 'typeorm'
import { BaseEntity } from './base.ts'
import type { Category } from './category.ts'

@Entity('products')
export class Product extends BaseEntity {
  @Column({ type: 'varchar', unique: true })
  name: string

  @Column({ type: 'int' })
  stock: number

  @ManyToMany('categories', (category: Category) => category.products)
  categories: Category[]
}
