import { Injectable, NotFoundException, Req, UnauthorizedException } from '@nestjs/common';
import { CreatePortfolioAccountDTO, CreatePortfolioDto, UpdatePortfolioAccountDTO, UpdatePortfolioDto } from './dto/create-portfolio.dto.js';
import { ReqUser } from '../types/current-user.type.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Portfolio } from './entities/portfolio.entity.js';
import { Repository } from 'typeorm';
import { PortfolioAccount } from './entities/portfolio-account.entity.js';
import { PortfolioBalances } from './entities/portfolio-balances.entity.js';
import { PortfolioTransaction, PortfolioTransactionType, TransactionStatus } from './entities/portfolio-transaction.entity.js';

@Injectable()
export class PortfolioService {
  constructor(
    @InjectRepository(Portfolio) private readonly portfolioRepository: Repository<Portfolio>,
    @InjectRepository(PortfolioAccount) private readonly portfolioAccountRepository: Repository<PortfolioAccount>,
    @InjectRepository(PortfolioBalances) private readonly portfolioBalanceRepository: Repository<PortfolioBalances>,
    @InjectRepository(PortfolioTransaction) private readonly portfolioTransactionRepository: Repository<PortfolioTransaction>

  ) { }
  async create(reqUser: ReqUser, createPortfolioDto: CreatePortfolioDto) {
    const portfolio = await this.portfolioRepository.save({
      portfolio_name: createPortfolioDto.portfolio_name,
      portfolio_type: createPortfolioDto.portfolio_type,
      base_currency: createPortfolioDto.basy_currency,
      user: {
        user_id: reqUser.user_id
      }
    })

    return {
      status: true,
      message: "Portfolio Created Successfully",
      portfolio: portfolio
    }
  }

  async update(reqUser: ReqUser, dto: UpdatePortfolioDto) {
    const portfolio = await this.portfolioRepository.findOne({
      where: {
        user: {
          user_id: reqUser.user_id
        },
        portfolio_id: dto.portfolio_id
      }
    })

    if (!portfolio) {
      throw new NotFoundException("No Portfolio Found")
    }

    portfolio.base_currency = dto.basy_currency,
      portfolio.is_active = dto.is_active,
      portfolio.portfolio_name = dto.portfolio_name
    portfolio.portfolio_type = dto.portfolio_type

    await this.portfolioRepository.save(portfolio)
    return {
      status: true,
      message: "Portfolio Updated Successfully",
      portfolio: portfolio
    }
  }

  async getPortfolioOfUser(reqUser: ReqUser) {
    const portfolios = await this.portfolioRepository.find({
      where: {
        user: {
          user_id: reqUser.user_id
        }
      },
      order: {
        portfolio_id: "DESC"
      }
    })

    return {
      status: true,
      message: "Portfolio Fetch Successfully",
      portfolios
    }
  }

  async createPortfolioAccount(reqUser: ReqUser, dto: CreatePortfolioAccountDTO) {
    const portfolio = await this.portfolioRepository.findOne({
      where: {
        portfolio_id: dto.portfolio_id,
        user: {
          user_id: reqUser.user_id
        }
      }
    })

    if (!portfolio) {
      throw new UnauthorizedException("You cannot create portfolio for other user")
    }

    const portfolio_account = await this.portfolioAccountRepository.save({
      portfolio: {
        portfolio_id: dto.portfolio_id
      },
      account_name: dto.account_name,
      initial_balance: dto.initial_balance,
      account_type: dto.portfolio_account_type,
      currency: dto.currency
    })

    await this.portfolioBalanceRepository.save({
      portfolio_account: portfolio_account,
      available_balance: dto.initial_balance,
      reserved_balance: "0",
      invested_amount: "0",
      realized_pnl: "0",
      unrealized_pnl: "0",
      total_equity: "0"
    })

    await this.portfolioTransactionRepository.save({
      portfolio_account: portfolio_account,
      type: PortfolioTransactionType.DEPOSIT,
      amount: dto.initial_balance,
      currency: dto.currency,
      transaction_status: TransactionStatus.COMPLETED
    })

    return {
      status: true,
      message: "Portfolio Account Created Successfully",
      portfolio_account
    }
  }

  async updatePortfolioAccount(reqUser: ReqUser, dto: UpdatePortfolioAccountDTO) {

    const portfolio = await this.portfolioRepository.findOne({
      where: {
        portfolio_id: dto.portfolio_id,
        user: {
          user_id: reqUser.user_id
        }
      }
    })

    if (!portfolio) {
      throw new UnauthorizedException("You cannot update portfolio of other user")
    }

    const portfolio_account = await this.portfolioAccountRepository.findOne({
      where: {
        portfolio_account_id: dto.portfolio_account_id
      }
    })

    if (portfolio_account) {
      throw new NotFoundException("Portfolio Account Not Found")
    }

    portfolio_account.account_name = dto.account_name
    portfolio_account.account_type = dto.portfolio_account_type
    portfolio_account.currency = dto.currency

    await this.portfolioAccountRepository.save(portfolio_account)

    return {
      status: true,
      message: "Portfolio Account Updated Successfully"
    }
  }

  async getPortfolioAccount(reqUser: ReqUser, portfolio_id: number) {
    const portfolio_accounts = await this.portfolioAccountRepository.find({
      where: {
        portfolio: {
          portfolio_id: portfolio_id,
          user: {
            user_id: reqUser.user_id
          }
        }
      },
      relations: {
        balances: true
      },
      select: {
        portfolio_account_id: true,
        account_name: true,
        account_type: true,
        is_active: true,
        initial_balance: true,
        currency: true,
        balances: {
          portfolio_balence_id: true,
          unrealized_pnl: true,
          realized_pnl: true
        }
      }
    })

    return {
      status: true,
      message: "Portfolio Fetch Successfully",
      portfolio_accounts
    }
  }

  async addPortfolioAccountAsset(reqUser: ReqUser) {

  }

  findAll() {
    return `This action returns all portfolio`;
  }

  findOne(id: number) {
    return `This action returns a #${id} portfolio`;
  }


  remove(id: number) {
    return `This action removes a #${id} portfolio`;
  }
}
