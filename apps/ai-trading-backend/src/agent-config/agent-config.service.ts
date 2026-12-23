import { Injectable } from '@nestjs/common';
import { CreateTradingConfigDto } from './dto/create-trading-config.dto.js';
import { UpdateTradingConfigDto } from './dto/update-trading-config.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { AgentConfig } from './entities/agent-config.entity.js';
import { Repository } from 'typeorm';
import { ReqUser } from '../types/current-user.type.js';

@Injectable()
export class AgentConfigService {
  constructor(
    @InjectRepository(AgentConfig) private readonly agentConfigRepo: Repository<AgentConfig>
  ) { }


  create(reqUser: ReqUser, createTradingConfigDto: CreateTradingConfigDto) {
    return 'This action adds a new tradingConfig';
  }

  findAll() {
    return `This action returns all tradingConfig`;
  }

  findOne(id: number) {
    return `This action returns a #${id} tradingConfig`;
  }

  update(id: number, updateTradingConfigDto: UpdateTradingConfigDto) {
    return `This action updates a #${id} tradingConfig`;
  }

  remove(id: number) {
    return `This action removes a #${id} tradingConfig`;
  }
}
