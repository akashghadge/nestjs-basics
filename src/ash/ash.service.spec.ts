import { Test, TestingModule } from '@nestjs/testing';
import { AshService } from './ash.service';

describe('AshService', () => {
  let service: AshService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AshService],
    }).compile();

    service = module.get<AshService>(AshService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
