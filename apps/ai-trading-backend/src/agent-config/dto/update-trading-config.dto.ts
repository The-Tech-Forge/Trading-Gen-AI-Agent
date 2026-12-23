import { PartialType } from '@nestjs/mapped-types';
import { CreateTradingConfigDto } from './create-trading-config.dto.js';

export class UpdateTradingConfigDto extends PartialType(CreateTradingConfigDto) {}
