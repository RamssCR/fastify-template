import { Column, Entity, OneToMany } from 'typeorm'
import { BaseEntity } from './base.ts'
import type { Session } from './session.ts'

@Entity('users')
export class User extends BaseEntity {
  @Column({ type: 'varchar', unique: true })
  username: string

  @Column({ type: 'varchar', unique: true })
  email: string

  @Column({ type: 'varchar' })
  password: string

  @OneToMany('sessions', (session: Session) => session.user)
  sessions: Session[]
}
