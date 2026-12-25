import { Module } from '@nestjs/common';
import { PortfolioService } from './portfolio.service.js';
import { PortfolioController } from './portfolio.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Portfolio } from './entities/portfolio.entity.js';
import { PortfolioAccount } from './entities/portfolio-account.entity.js';
import { PortfolioBalances } from './entities/portfolio-balances.entity.js';
import { PortfolioPosition } from './entities/portfolio-postion.entity.js';
import { PortfolioTransaction } from './entities/portfolio-transaction.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Portfolio,
      PortfolioAccount,
      PortfolioBalances,
      PortfolioPosition,
      PortfolioTransaction
    ])
  ],
  controllers: [PortfolioController],
  providers: [PortfolioService],
})
export class PortfolioModule { }
