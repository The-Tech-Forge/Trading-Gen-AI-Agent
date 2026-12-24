import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { DbModule } from './db/db.module.js';
import { AiModelModule } from './ai-model/ai-model.module.js';
import { CreditModule } from './credit/credit.module.js';
import { AgentConfigModule } from './agent-config/agent-config.module.js';
import { AgentModule } from './agent/agent.module.js';
import { TradeModule } from './trade/trade.module.js';
import { TradingConfigModule } from './trading-config/trading-config.module.js';
import { PortfolioModule } from './portfolio/portfolio.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [AuthModule, UsersModule, DbModule, AiModelModule, CreditModule, AgentConfigModule, AgentModule, TradeModule, TradingConfigModule, PortfolioModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
