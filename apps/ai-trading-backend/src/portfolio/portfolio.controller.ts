import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { PortfolioService } from './portfolio.service.js';
import { CreatePortfolioDto, UpdatePortfolioDto } from './dto/create-portfolio.dto.js';
import { CurrentUser } from './dto/auth/decorators/current-user.decorator.js';
import { ReqUser } from '../types/current-user.type.js';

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
