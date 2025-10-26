import { Module } from '@nestjs/common';
import { MeiliService } from './meili.service';
import { MeiliController } from './meili.controller';

@Module({
  providers: [MeiliService],
  controllers: [MeiliController],
  exports: [MeiliService],
})
export class MeiliModule {}










