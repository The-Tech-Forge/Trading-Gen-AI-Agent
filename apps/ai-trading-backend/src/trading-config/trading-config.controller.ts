import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { TradingConfigService } from './trading-config.service.js';
import { CreateTradingConfigDto } from './dto/create-trading-config.dto.js';
import { UpdateTradingConfigDto } from './dto/update-trading-config.dto.js';

@Controller('trading-config')
export class TradingConfigController {
  constructor(private readonly tradingConfigService: TradingConfigService) { }

  @Post()
  create(@Body() createTradingConfigDto: CreateTradingConfigDto) {
    return this.tradingConfigService.create(createTradingConfigDto);
  }

  @Get()
  findAll() {
    return this.tradingConfigService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tradingConfigService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTradingConfigDto: UpdateTradingConfigDto) {
    return this.tradingConfigService.update(+id, updateTradingConfigDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tradingConfigService.remove(+id);
  }
}
