import { Test, TestingModule } from '@nestjs/testing';
import { TradingConfigService } from './trading-config.service.js';

describe('TradingConfigService', () => {
  let service: TradingConfigService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TradingConfigService],
    }).compile();

    service = module.get<TradingConfigService>(TradingConfigService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
