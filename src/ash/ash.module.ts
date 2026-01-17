import { Module } from '@nestjs/common';
import { AshController } from './ash.controller';
import { AshService } from './ash.service';

@Module({
  controllers: [AshController],
  providers: [AshService]
})
export class AshModule {}
