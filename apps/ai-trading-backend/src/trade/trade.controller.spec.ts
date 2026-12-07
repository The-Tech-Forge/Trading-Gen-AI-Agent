import { Test, TestingModule } from '@nestjs/testing';
import { TradeController } from './trade.controller.js';
import { TradeService } from './trade.service.js';

describe('TradeController', () => {
  let controller: TradeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TradeController],
      providers: [TradeService],
    }).compile();

    controller = module.get<TradeController>(TradeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
