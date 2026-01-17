import { Test, TestingModule } from '@nestjs/testing';
import { AshController } from './ash.controller';

describe('AshController', () => {
  let controller: AshController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AshController],
    }).compile();

    controller = module.get<AshController>(AshController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
