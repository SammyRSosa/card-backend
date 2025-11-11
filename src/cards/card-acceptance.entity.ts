import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Card } from './card.entity';
import { TrustGroup } from '../trust-groups/trust-group.entity';
import { User } from '../users/user.entity';

@Entity()
export class CardAcceptance {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Card, { eager: true })
  card: Card;

  @ManyToOne(() => TrustGroup, { eager: true })
  group: TrustGroup;

  @ManyToOne(() => User, { eager: true })
  user: User;
}
