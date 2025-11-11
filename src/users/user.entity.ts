import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { TrustGroup } from '../trust-groups/trust-group.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @ManyToMany(() => TrustGroup, group => group.members)
  groups: TrustGroup[];
}
