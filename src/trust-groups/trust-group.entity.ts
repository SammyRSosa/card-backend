import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { User } from '../users/user.entity';
import { Card } from 'src/cards/card.entity';

export type GroupType = 'friendly' | 'relationship';

@Entity()
export class TrustGroup {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'enum', enum: ['friendly', 'relationship'] })
  type: GroupType;

  @ManyToMany(() => User, user => user.groups)
  @JoinTable()
  members: User[];

  @ManyToMany(() => Card, card => card.groups)
  @JoinTable() // tabla intermedia trustgroup_cards
  cards: Card[];
}
