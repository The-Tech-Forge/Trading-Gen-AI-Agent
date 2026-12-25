import { Module } from '@nestjs/common';
import { TradingConfigService } from './trading-config.service.js';
import { TradingConfigController } from './trading-config.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TradingConfig } from './entities/trading-config.entity.js';
import { TradingTimeframe } from './entities/trading-timeframe.entity.js';
import { TradingRisk } from './entities/trading-risk.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([TradingConfig, TradingTimeframe, TradingRisk])
  ],
  controllers: [TradingConfigController],
  providers: [TradingConfigService],
})
export class TradingConfigModule { }
