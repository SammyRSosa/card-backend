import { Test, TestingModule } from '@nestjs/testing';
import { TrustGroupsController } from './trust-groups.controller';

describe('TrustGroupsController', () => {
  let controller: TrustGroupsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TrustGroupsController],
    }).compile();

    controller = module.get<TrustGroupsController>(TrustGroupsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
