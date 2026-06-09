import { Column, Entity } from 'typeorm'
import { BaseEntity } from './base'

@Entity('images')
export class Image extends BaseEntity {
  @Column({ type: 'varchar', unique: true })
  filename: string

  @Column({ type: 'varchar' })
  mimetype: string

  @Column({ type: 'int' })
  size: number

  @Column({ type: 'varchar', unique: true })
  storageKey: string

  @Column({ type: 'varchar', unique: true })
  checksum: string

  @Column({ type: 'varchar', unique: true })
  url: string
}
