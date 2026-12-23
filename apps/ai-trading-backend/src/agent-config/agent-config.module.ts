import { Module } from '@nestjs/common';
import { AgentConfigService } from './agent-config.service.js';
import { AgentConfigController } from './agent-config.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgentConfig } from './entities/agent-config.entity.js';
import { Agent } from './entities/agent.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AgentConfig,
      Agent
    ])
  ],
  controllers: [AgentConfigController],
  providers: [AgentConfigService],
})
export class AgentConfigModule { }
