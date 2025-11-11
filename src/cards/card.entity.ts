import { TrustGroup } from 'src/trust-groups/trust-group.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToMany } from 'typeorm';

@Entity()
export class Card {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({nullable: true})
  description: string;

  @ManyToMany(() => TrustGroup, group => group.cards)
  groups: TrustGroup[]; 
}
