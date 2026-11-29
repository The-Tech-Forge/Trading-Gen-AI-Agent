import { Module } from '@nestjs/common';
import { SharedUtilsService } from './shared-utils.service.js';

@Module({
  providers: [SharedUtilsService],
  exports: [SharedUtilsService],
})
export class SharedUtilsModule {}
