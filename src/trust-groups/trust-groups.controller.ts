import { Controller, Post, Body, Get } from '@nestjs/common';
import { TrustGroupsService } from './trust-groups.service';
import { CreateTrustGroupDto } from './dto/create-trust-group.dto';
import { TrustGroup } from './trust-group.entity';

@Controller('trust-groups')
export class TrustGroupsController {
  constructor(private readonly trustGroupsService: TrustGroupsService) {}

  @Post()
  create(@Body() dto: CreateTrustGroupDto): Promise<TrustGroup> {
    return this.trustGroupsService.create(dto);
  }

  @Get()
  findAll(): Promise<TrustGroup[]> {
    return this.trustGroupsService.findAll();
  }
}
