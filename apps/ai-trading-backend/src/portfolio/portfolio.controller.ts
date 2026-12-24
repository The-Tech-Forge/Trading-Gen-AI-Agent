import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { PortfolioService } from './portfolio.service.js';
import { CreatePortfolioAccountDTO, CreatePortfolioDto, UpdatePortfolioAccountDTO, UpdatePortfolioDto } from './dto/create-portfolio.dto.js';
import { ReqUser } from '../types/current-user.type.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';

@Controller('portfolio')
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) { }

  @Post()
  create(@CurrentUser() reqUser: ReqUser, @Body() createPortfolioDto: CreatePortfolioDto) {
    return this.portfolioService.create(reqUser, createPortfolioDto);
  }

  @Put()
  update(@CurrentUser() reqUser: ReqUser, @Body() updatePortfolioDto: UpdatePortfolioDto) {
    return this.portfolioService.update(reqUser, updatePortfolioDto);
  }

  @Get()
  getPortfolioOfUser(@CurrentUser() reqUser: ReqUser) {
    return this.portfolioService.getPortfolioOfUser(reqUser)
  }

  @Post("/account")
  createPortfolioAccount(@CurrentUser() reqUser: ReqUser, @Body() dto: CreatePortfolioAccountDTO) {
    return this.portfolioService.createPortfolioAccount(reqUser, dto)
  }

  @Put("/account")
  updatePortfolioAccount(@CurrentUser() reqUser: ReqUser, @Body() dto: UpdatePortfolioAccountDTO) {
    return this.portfolioService.updatePortfolioAccount(reqUser, dto)
  }

  @Get("/account/:portfolio_id")
  getAllPortfolio(@CurrentUser() reqUser: ReqUser, @Param("portfolio_id") portfolio_id: number) {
    return this.portfolioService.getPortfolioAccount(reqUser, portfolio_id)
  }

  @Get()
  findAll() {
    return this.portfolioService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.portfolioService.findOne(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.portfolioService.remove(+id);
  }
}
