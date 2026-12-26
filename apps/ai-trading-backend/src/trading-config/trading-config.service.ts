import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTradingConfigDto, UpdateTradingConfigDTO } from './dto/create-trading-config.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { TradingConfig, TradingMode } from './entities/trading-config.entity.js';
import { Repository } from 'typeorm';
import { ReqUser } from '../types/current-user.type.js';
import { PortfolioAccount } from '../portfolio/entities/portfolio-account.entity.js';
import { PortfolioPosition } from '../portfolio/entities/portfolio-postion.entity.js';
import { TradingRisk } from './entities/trading-risk.entity.js';
import { TradingTimeframe } from './entities/trading-timeframe.entity.js';
import { Decimal } from 'decimal.js';
import { Transactional } from 'typeorm-transactional';


@Injectable()
export class TradingConfigService {
  constructor(
    @InjectRepository(TradingConfig)
    private readonly tradingConfigRepository: Repository<TradingConfig>,
    @InjectRepository(TradingRisk) private readonly tradingRiskRepository: Repository<TradingRisk>,
    @InjectRepository(TradingTimeframe) private readonly tradingTimeframeRepository: Repository<TradingTimeframe>,
    @InjectRepository(PortfolioAccount) private readonly portfolioAccountRepository: Repository<PortfolioAccount>,
    @InjectRepository(PortfolioPosition) private readonly portfolioBalanceRepository: Repository<PortfolioPosition>
  ) { }


  async getAvailableBalances(portfolio_account_id: number, user_id: string, allocated_capital: string, trading_risk_id?: number) {
    const portfolio_account = await this.portfolioAccountRepository.findOne({
      where: {
        portfolio_account_id: portfolio_account_id,
        portfolio: {
          user: {
            user_id: user_id
          }
        }
      },
      relations: {
        trading_config: {
          trading_risk: true
        }
      },
      select: {
        portfolio_account_id: true,
        initial_balance: true,
        trading_config: {
          trading_config_id: true,
          trading_risk: {
            trading_risk_id: true,
            allocated_capital: true
          }
        }
      }
    })

    if (!portfolio_account) {
      throw new NotFoundException("Portfolio Account Not Found")
    }

    let available_balance = new Decimal(portfolio_account.initial_balance)
    for (const tr of portfolio_account.trading_config) {
      if (trading_risk_id && trading_risk_id == tr.trading_risk.trading_risk_id) continue;
      available_balance = available_balance.sub(new Decimal(tr.trading_risk.allocated_capital))
    }

    if (available_balance.lt(new Decimal(allocated_capital))) {
      throw new BadRequestException(`Insufficient Balance : Available Balance ${available_balance} is less than Required Balance ${allocated_capital}`)
    }

    return {
      portfolio_account
    }
  }

  @Transactional()
  async create(reqUser: ReqUser, dto: CreateTradingConfigDto) {

    const { portfolio_account } = await this.getAvailableBalances(dto.portfolio_account_id, reqUser.user_id, dto.allocated_capital)

    const trading_config = await this.tradingConfigRepository.save({
      portfolio_account: portfolio_account,
      user: {
        user_id: reqUser.user_id
      },
      asset: {
        asset_id: dto.asset_id
      },
      trading_style: dto.trading_style,
      trading_direction: dto.trading_direction,
      trading_days: dto.trading_days,
      trading_start_time: dto.trading_start_time,
      trading_end_time: dto.trading_end_time,
      timezone: dto.timezone,
      trading_mode: TradingMode.AUTOMATIC,
      allow_market_orders: dto.allow_market_orders,
      allow_limit_orders: dto.allow_limit_orders,
      allow_short_selling: dto.allow_short_selling,
      allow_leverage: dto.allow_leverage,
      max_leverage: dto.max_leverage,
      avoid_high_volatility: dto.avoid_high_volatility,
      avoid_major_news: dto.avoid_major_news,
      notify_trade_opportunity: dto.notify_trade_opportunity,
      notify_trade_executed: dto.notify_trade_executed,
      notify_trade_rejected: dto.notify_trade_rejected,
      notify_stop_loss: dto.notify_stop_loss,
      notify_daily_summary: dto.notify_daily_summary,
      notify_agent_errors: dto.notify_agent_errors,
    })

    const trading_risk = await this.tradingRiskRepository.save({
      allocated_capital: dto.allocated_capital,
      max_risk_per_trade_percentage: dto.max_risk_per_trade_percentage,
      max_daily_loss_percentage: dto.max_daily_loss_percentage,
      max_open_positions: dto.max_open_positions,
      max_trades_per_day: dto.max_trades_per_day,
      max_portfolio_exposure_percentage: dto.max_portfolio_exposure_percentage,
      default_stop_loss_percentage: dto.default_stop_loss_percentage,
      default_take_profit_percentage: dto.default_take_profit_percentage,
      trading_config: trading_config
    })

    const timeframes = []
    for (const tt of dto.trading_timeframes) {
      const timeframe = await this.tradingTimeframeRepository.create({
        timeframe: tt.timeframe,
        timeframe_purpose: tt.timeframe_purpose,
        trading_config: trading_config
      })
      timeframes.push(timeframe)
    }

    const saved_timeframes = await this.tradingTimeframeRepository.save(timeframes)

    trading_config.trading_risk = trading_risk
    trading_config.trading_timeframes = saved_timeframes

    return {
      status: true,
      message: "Trading Config Created Successfully",
      trading_config
    }
  }

  @Transactional()
  async update(reqUser: ReqUser, dto: UpdateTradingConfigDTO) {



    const trading_config = await this.tradingConfigRepository.findOne({
      where: {
        trading_config_id: dto.trading_config_id,
        user: {
          user_id: reqUser.user_id
        }
      },
      relations: {
        trading_risk: true,
        trading_timeframes: true
      },
      lock: {
        mode: "pessimistic_write"
      }
    });

    if (!trading_config) {
      throw new NotFoundException("Trading Config Not Found")
    }

    Object.assign(trading_config, {
      trading_style: dto.trading_style,
      trading_direction: dto.trading_direction,
      trading_days: dto.trading_days,
      trading_start_time: dto.trading_start_time,
      trading_end_time: dto.trading_end_time,
      timezone: dto.timezone,
      allow_market_orders: dto.allow_market_orders,
      allow_limit_orders: dto.allow_limit_orders,
      allow_short_selling: dto.allow_short_selling,
      allow_leverage: dto.allow_leverage,
      max_leverage: dto.allow_leverage ? dto.max_leverage : null,
      avoid_high_volatility: dto.avoid_high_volatility,
      avoid_major_news: dto.avoid_major_news,
      notify_trade_opportunity: dto.notify_trade_opportunity,
      notify_trade_executed: dto.notify_trade_executed,
      notify_trade_rejected: dto.notify_trade_rejected,
      notify_stop_loss: dto.notify_stop_loss,
      notify_daily_summary: dto.notify_daily_summary,
      notify_agent_errors: dto.notify_agent_errors
    });

    await this.tradingConfigRepository.save(trading_config);

    const trading_risk = trading_config.trading_risk;

    if (!trading_risk) {
      throw new NotFoundException("Trading Risk Configuration Not Found");
    }

    await this.getAvailableBalances(dto.portfolio_account_id, reqUser.user_id, dto.allocated_capital, trading_risk.trading_risk_id)

    Object.assign(trading_risk, {
      allocated_capital: dto.allocated_capital,
      max_risk_per_trade_percentage: dto.max_risk_per_trade_percentage,
      max_daily_loss_percentage: dto.max_daily_loss_percentage,
      max_open_positions: dto.max_open_positions,
      max_trades_per_day: dto.max_trades_per_day,
      max_portfolio_exposure_percentage: dto.max_portfolio_exposure_percentage,
      default_stop_loss_percentage: dto.default_stop_loss_percentage,
      default_take_profit_percentage: dto.default_take_profit_percentage
    });

    await this.tradingRiskRepository.save(trading_risk);

    for (const timeframeDto of dto.trading_timeframes) {

      switch (timeframeDto.action) {

        case "create": {

          const newTimeframe = this.tradingTimeframeRepository.create({
            timeframe: timeframeDto.timeframe,
            timeframe_purpose: timeframeDto.timeframe_purpose,
            trading_config
          });

          await this.tradingTimeframeRepository.save(newTimeframe);

          break;
        }

        case "update": {

          if (!timeframeDto.trading_timeframe_id) {
            throw new BadRequestException(
              "Trading timeframe ID is required for update"
            );
          }

          const existingTimeframe = trading_config.trading_timeframes.find(
            (tf) => tf.trading_timeframe_id === timeframeDto.trading_timeframe_id
          );

          if (!existingTimeframe) {
            throw new NotFoundException(
              "Trading Timeframe Not Found"
            );
          }

          existingTimeframe.timeframe = timeframeDto.timeframe;
          existingTimeframe.timeframe_purpose = timeframeDto.timeframe_purpose;

          await this.tradingTimeframeRepository.save(existingTimeframe);

          break;
        }

        case "delete": {

          if (!timeframeDto.trading_timeframe_id) {
            throw new BadRequestException(
              "Trading timeframe ID is required for delete"
            );
          }

          const existingTimeframe = trading_config.trading_timeframes.find(
            (tf) => tf.trading_timeframe_id === timeframeDto.trading_timeframe_id
          );

          if (!existingTimeframe) {
            throw new NotFoundException(
              "Trading Timeframe Not Found"
            );
          }

          await this.tradingTimeframeRepository.remove(existingTimeframe);

          break;
        }

        default:
          throw new BadRequestException("Invalid timeframe action");
      }
    }

    const { trading_config: updated_trading_config } = await this.findOne(trading_config.trading_config_id)
    return {
      status: true,
      message: "Trading Config Updated Successfully",
      updated_trading_config
    }

  }

  async findAll(reqUser: ReqUser, portfolio_account_id: number) {
    const trading_config = await this.tradingConfigRepository.find({
      where: {
        user: {
          user_id: reqUser.user_id
        },
        portfolio_account: {
          portfolio_account_id
        }
      },
      relations: {
        trading_risk: true,
        trading_timeframes: true,
        asset: true
      }
    })

    return {
      status: true,
      message: "Trading Config Fetch Successfully",
      trading_config
    }
  }

  async findOne(id: number) {
    const trading_config = await this.tradingConfigRepository.findOne({
      where: {
        trading_config_id: id
      },
      relations: {
        trading_risk: true,
        trading_timeframes: true,
        asset: true
      }
    });
    return {
      status: true,
      message: "Trading Config Fetch Successfully",
      trading_config
    };
  }

  async remove(id: number) {
    return `This action removes a #${id} tradingConfig`;
  }
}
