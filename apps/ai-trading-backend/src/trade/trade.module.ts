import { Module } from '@nestjs/common';
import { TradeService } from './trade.service.js';
import { TradeController } from './trade.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Market } from './entities/market.entity.js';
import { Exchange } from './entities/exchange.entity.js';
import { Assets } from './entities/assets.entity.js';
import { HttpModule } from '@nestjs/axios';
import { TimeSeries } from './entities/time-series.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Market, Exchange, Assets, TimeSeries]),
    HttpModule
  ],
  controllers: [TradeController],
  providers: [TradeService],
})
export class TradeModule { }
