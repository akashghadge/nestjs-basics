import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AshModule } from './ash/ash.module';
import { TempModule } from './temp/temp.module';

@Module({
  imports: [AshModule, TempModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
