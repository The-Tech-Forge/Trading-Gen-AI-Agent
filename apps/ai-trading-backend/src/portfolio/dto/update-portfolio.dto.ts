import { PartialType } from '@nestjs/mapped-types';
import { CreatePortfolioDto } from './create-portfolio.dto.js';

export class UpdatePortfolioDto extends PartialType(CreatePortfolioDto) {}
