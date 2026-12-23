import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { AgentConfigService } from './agent-config.service.js';
import { CreateTradingConfigDto } from './dto/create-trading-config.dto.js';
import { UpdateTradingConfigDto } from './dto/update-trading-config.dto.js';

@Controller('agent-config')
export class AgentConfigController {
  constructor(private readonly agentConfigService: AgentConfigService) { }

  // @Post()
  // create(@Body() createTradingConfigDto: CreateTradingConfigDto) {
  //   return this.agentConfigService.create(createTradingConfigDto);
  // }

  @Get()
  findAll() {
    return this.agentConfigService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.agentConfigService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTradingConfigDto: UpdateTradingConfigDto) {
    return this.agentConfigService.update(+id, updateTradingConfigDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.agentConfigService.remove(+id);
  }
}
