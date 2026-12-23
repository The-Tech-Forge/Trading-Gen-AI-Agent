import { Test, TestingModule } from '@nestjs/testing';
import { TradingConfigController } from './agent-config.controller.js';
import { TradingConfigService } from './agent-config.service.js';

describe('TradingConfigController', () => {
  let controller: TradingConfigController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TradingConfigController],
      providers: [TradingConfigService],
    }).compile();

    controller = module.get<TradingConfigController>(TradingConfigController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
