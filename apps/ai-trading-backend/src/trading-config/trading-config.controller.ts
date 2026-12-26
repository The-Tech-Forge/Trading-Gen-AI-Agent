import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { TradingConfigService } from './trading-config.service.js';
import { CreateTradingConfigDto, UpdateTradingConfigDTO } from './dto/create-trading-config.dto.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { ReqUser } from '../types/current-user.type.js';

@Controller('trading-config')
export class TradingConfigController {
  constructor(private readonly tradingConfigService: TradingConfigService) { }

  @Post()
  create(@CurrentUser() reqUser: ReqUser, @Body() createTradingConfigDto: CreateTradingConfigDto) {
    return this.tradingConfigService.create(reqUser, createTradingConfigDto);
  }

  @Put()
  update(@CurrentUser() reqUser: ReqUser, @Body() updateTradingConfigDto: UpdateTradingConfigDTO) {
    return this.tradingConfigService.update(reqUser, updateTradingConfigDto);
  }


  @Get("/:portfolio_account_id")
  findAll(@CurrentUser() reqUser: ReqUser, @Param("portfolio_account_id") portfolio_account_id: number) {
    return this.tradingConfigService.findAll(reqUser, portfolio_account_id);
  }
}
