import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './ash/user.module';
import { TempModule } from './temp/temp.module';

@Module({
  imports: [UserModule, TempModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
