import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrustGroupsService } from './trust-groups.service';
import { TrustGroupsController } from './trust-groups.controller';
import { TrustGroup } from './trust-group.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TrustGroup, User])],
  providers: [TrustGroupsService],
  controllers: [TrustGroupsController],
})
export class TrustGroupsModule {}
