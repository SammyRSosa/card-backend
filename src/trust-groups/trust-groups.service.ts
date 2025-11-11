import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TrustGroup } from './trust-group.entity';
import { User } from '../users/user.entity';
import { CreateTrustGroupDto } from './dto/create-trust-group.dto';

@Injectable()
export class TrustGroupsService {
  constructor(
    @InjectRepository(TrustGroup)
    private trustGroupsRepository: Repository<TrustGroup>,

    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(dto: CreateTrustGroupDto): Promise<TrustGroup> {
    const users = await this.usersRepository.findByIds(dto.userIds);

    if (users.length !== dto.userIds.length) {
      throw new Error('Algunos usuarios no existen');
    }

    const group = this.trustGroupsRepository.create({
      name: dto.name,
      type: dto.type,
      members: users,
    });

    return this.trustGroupsRepository.save(group);
  }

  findAll(): Promise<TrustGroup[]> {
    return this.trustGroupsRepository.find({ relations: ['members'] });
  }
}
