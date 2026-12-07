import { Injectable } from '@nestjs/common';
import { CreateTradingConfigDto } from './dto/create-trading-config.dto.js';
import { UpdateTradingConfigDto } from './dto/update-trading-config.dto.js';

@Injectable()
export class TradingConfigService {



  create(createTradingConfigDto: CreateTradingConfigDto) {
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
