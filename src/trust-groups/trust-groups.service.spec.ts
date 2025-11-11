import { Test, TestingModule } from '@nestjs/testing';
import { TrustGroupsService } from './trust-groups.service';

describe('TrustGroupsService', () => {
  let service: TrustGroupsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TrustGroupsService],
    }).compile();

    service = module.get<TrustGroupsService>(TrustGroupsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
