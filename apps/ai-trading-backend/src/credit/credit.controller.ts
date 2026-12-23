import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreditService } from './credit.service.js';
import { AddCreditWalletDTO, CreateCreditDto, GetUserCreditDTO } from './dto/create-credit.dto.js';
import { UpdateCreditDto } from './dto/update-credit.dto.js';
import { CurrentUser } from '../portfolio/dto/auth/decorators/current-user.decorator.js';
import { ReqUser } from '../types/current-user.type.js';
import { Roles } from '../portfolio/dto/auth/decorators/roles.decorator.js';
import { UserType } from '../users/entities/user.entity.js';

@Controller('credit')
export class CreditController {
  constructor(private readonly creditService: CreditService) { }

  @Post()
  create(@CurrentUser() reqUser: ReqUser, @Body() createCreditDto: CreateCreditDto) {
    return this.creditService.create(reqUser, createCreditDto);
  }

  @Get()
  findOne(@CurrentUser() reqUser: ReqUser) {
    return this.creditService.findOne(reqUser);
  }

  @Get("/transaction/:page_no")
  findTransaction(@Param("page_no") page_no: number, @CurrentUser() reqUser: ReqUser) {
    return this.creditService.findTransaction(reqUser, page_no)
  }

  @Roles(UserType.ADMIN)
  @Post("/admin")
  addCreditByAdmin(@Body() dto: AddCreditWalletDTO) {
    return this.creditService.addCreditInWalletAdmin(dto)
  }

  @Roles(UserType.ADMIN)
  @Get("/admin")
  getUserWallet(@Body() dto: GetUserCreditDTO) {
    return this.creditService.getUserWallet(dto)
  }

  @Roles(UserType.ADMIN)
  @Get("/admin/transaction")
  getUserWalletTransaction(@Body() dto: GetUserCreditDTO) {
    return this.creditService.getUserWalletTransaction(dto)
  }

  // @Get()
  // findAll() {
  //   return this.creditService.findAll();
  // }



  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCreditDto: UpdateCreditDto) {
    return this.creditService.update(+id, updateCreditDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.creditService.remove(+id);
  }
}
