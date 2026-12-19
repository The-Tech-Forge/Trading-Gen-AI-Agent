import { Module } from '@nestjs/common';
import { CreditService } from './credit.service.js';
import { CreditController } from './credit.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreditWallet } from './entities/credit-wallet.entity.js';
import { CreditTransaction } from './entities/credit-transaction.entity.js';
import { User } from '../users/entities/user.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CreditWallet,
      CreditTransaction,
      User
    ])
  ],
  controllers: [CreditController],
  providers: [CreditService],
})
export class CreditModule { }
