import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseModule } from './Database/database.module.js';
import { IdempotencyModule } from './idempotency/idempotency.module.js';
import { AuthModule } from './modules/auth/auth.module.js';

@Module({
  imports: [DatabaseModule, AuthModule, IdempotencyModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
