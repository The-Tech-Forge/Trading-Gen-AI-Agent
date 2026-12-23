import { Injectable, NotFoundException, Req } from '@nestjs/common';
import { CreatePortfolioDto, UpdatePortfolioDto } from './dto/create-portfolio.dto.js';
import { ReqUser } from '../types/current-user.type.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Portfolio } from './entities/portfolio.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class PortfolioService {
  constructor(
    @InjectRepository(Portfolio) private readonly portfolioRepository: Repository<Portfolio>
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
