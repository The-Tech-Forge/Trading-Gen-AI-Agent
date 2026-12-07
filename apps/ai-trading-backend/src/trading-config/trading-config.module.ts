import { Module } from '@nestjs/common';
import { TradingConfigService } from './trading-config.service.js';
import { TradingConfigController } from './trading-config.controller.js';

@Module({
  controllers: [TradingConfigController],
  providers: [TradingConfigService],
})
export class TradingConfigModule { }
