import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Query } from '@nestjs/common';
import { AddMarketDTO, UpdateMarketDTO } from './dto/market.dto.js';
import { Roles } from '../portfolio/dto/auth/decorators/roles.decorator.js';
import { UserType } from '../users/entities/user.entity.js';
import { CurrentUser } from '../portfolio/dto/auth/decorators/current-user.decorator.js';
import { ReqUser } from '../types/current-user.type.js';
import { TradeService } from './trade.service.js';
import { GetAssets, SyncTimeSeriesDTO } from './dto/assets.dto.js';
import { AddExchange, GetExchange } from './dto/exchange.dto.js';

@Controller('trade')
export class TradeController {
  constructor(private readonly tradeService: TradeService) { }

  @Roles(UserType.ADMIN)
  @Post('/market')
  addMarket(@Body() dto: AddMarketDTO) {
    return this.tradeService.addMarket(dto);
  }

  @Roles(UserType.ADMIN)
  @Put('/market')
  updateMarket(@Body() dto: UpdateMarketDTO) {
    return this.tradeService.updateMarket(dto);
  }

  @Get("/market")
  getMarket(@CurrentUser() user: ReqUser) {
    return this.tradeService.getMarkets(user.user_type);
  }

  @Roles(UserType.ADMIN)
  @Post("/exchange")
  addExchange(@Body() dto: AddExchange) {
    return this.tradeService.addExchange(dto);
  }

  @Get("/exchange")
  getExchange(@CurrentUser() user: ReqUser, @Query() query: GetExchange) {
    return this.tradeService.getExchange(user.user_type, query);
  }

  @Roles(UserType.ADMIN)
  @Post("/assets/:exchange_id")
  syncAssets(@Param("exchange_id") exchange_id: string) {
    return this.tradeService.syncAssets(exchange_id);
  }

  @Get("/assets")
  getAssets(@CurrentUser() user: ReqUser, @Query() query: GetAssets) {
    return this.tradeService.getAssets(user.user_type, query);
  }

  @Post("/time-series")
  syncTimeSeriesData(@Body() body: SyncTimeSeriesDTO) {
    return this.tradeService.syncAssetTimeSeriesData(body)
  }

  @Get("/time-series")
  getTimeSeriesData(@Query() query: SyncTimeSeriesDTO) {
    return this.tradeService.getTimeSeriesData(query)
  }
}
