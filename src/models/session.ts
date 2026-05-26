import { Column, Entity, ManyToOne } from 'typeorm'
import { BaseEntity } from './base.ts'
import type { User } from './user.ts'

@Entity('sessions')
export class Session extends BaseEntity {
  @Column({ type: 'varchar', unique: true })
  token: string

  @Column({ type: 'timestamp with time zone' })
  expiresAt: Date

  @Column({ type: 'timestamp with time zone' })
  revokedAt: Date

  @ManyToOne('users', (user: User) => user.sessions)
  user: User
}
