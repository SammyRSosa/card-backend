import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CardsService } from './cards.service';
import { CardsController } from './cards.controller';
import { Card } from './card.entity';
import { CardAcceptance } from './card-acceptance.entity';
import { TrustGroup } from '../trust-groups/trust-group.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Card, CardAcceptance, TrustGroup, User])],
  providers: [CardsService],
  controllers: [CardsController],
})
export class CardsModule {}
