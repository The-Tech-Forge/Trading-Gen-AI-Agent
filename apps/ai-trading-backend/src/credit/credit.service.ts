import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { AddCreditWalletDTO, CreateCreditDto, GetUserCreditDTO } from './dto/create-credit.dto.js';
import { UpdateCreditDto } from './dto/update-credit.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { CreditWallet } from './entities/credit-wallet.entity.js';
import { Repository } from 'typeorm';
import { CreditTransaction, CreditTransactionType } from './entities/credit-transaction.entity.js';
import { ReqUser } from '../types/current-user.type.js';
import { Transactional } from 'typeorm-transactional';
import { User, UserType } from '../users/entities/user.entity.js';
import { Decimal } from 'decimal.js';

@Injectable()
export class CreditService {

  constructor(
    @InjectRepository(CreditWallet) private creditWalletRepo: Repository<CreditWallet>,
    @InjectRepository(CreditTransaction) private creditTransactionRepo: Repository<CreditTransaction>,
    @InjectRepository(User) private userRepo: Repository<User>
  ) { }


  @Transactional()
  async create(reqUser: ReqUser, createCreditDto: CreateCreditDto) {
    const { amount, idempotency_key, transaction_type } = createCreditDto;

    // 1. Validate amount
    const newCredit = new Decimal(amount);

    if (!newCredit.isFinite() || newCredit.lte(0)) {
      throw new BadRequestException('Credit amount must be greater than zero');
    }

    const user = await this.userRepo.findOne({
      where: {
        user_id: reqUser.user_id
      },
      lock: {
        mode: 'pessimistic_write'
      },
      select: {
        user_id: true
      }
    })

    if (!user) {
      throw new NotFoundException('User not found');
    }

    let wallet = await this.creditWalletRepo.findOne({
      where: {
        user: {
          user_id: reqUser.user_id
        }
      },
      lock: {
        mode: "pessimistic_write"
      },
      select: {
        credit_wallet_id: true,
        balance: true,
        user: {
          user_id: true
        }
      }
    })

    if (!wallet) {
      wallet = await this.creditWalletRepo.save({
        user: {
          user_id: reqUser.user_id
        },
        balance: "0"
      })
    }

    const existingTransaction = await this.creditTransactionRepo.findOne({
      where: {
        idempotency_key: idempotency_key
      },
      relations: {
        credit_wallet: {
          user: true
        }
      },
      select: {
        credit_transaction_id: true,
        credit_wallet: {
          credit_wallet_id: true,
          balance: true,
          user: {
            user_id: true
          }
        }
      }
    })

    if (existingTransaction) {
      if (existingTransaction.credit_wallet.user.user_id !== reqUser.user_id) {
        throw new ConflictException("Invalid Idempotency Key!")
      }

      return {
        status: true,
        message: 'Credit transaction already processed',
        wallet: existingTransaction.credit_wallet,
        transaction: existingTransaction,
      };
    }

    const before_balance = new Decimal(wallet.balance)
    const after_balance = before_balance.plus(newCredit)

    await this.creditTransactionRepo.save({
      before_balance: before_balance.toFixed(10),
      amount: newCredit.toFixed(10),
      after_balance: after_balance.toFixed(10),
      idempotency_key: createCreditDto.idempotency_key,
      credit_wallet: wallet,
      transaction_type: createCreditDto.transaction_type,
    })

    wallet.balance = after_balance.toFixed(10)

    await this.creditWalletRepo.save(wallet)

    return {
      status: true,
      message: "Credit Added Successfully",
      wallet: wallet
    }
  }

  async findOne(reqUser: ReqUser) {
    const wallet = await this.creditWalletRepo.findOne({
      where: {
        user: {
          user_id: reqUser.user_id
        }
      }
    })

    if (!wallet) {
      throw new NotFoundException("Wallet Not Found")
    }

    const { transactions } = await this.findTransaction(reqUser, 1)

    return {
      status: true,
      message: "Wallet Fetch Successfully",
      wallet,
      transactions
    }
  }

  async findTransaction(reqUser: ReqUser, page: number) {
    const transactions = await this.creditTransactionRepo.find(
      {
        where: {
          credit_wallet: {
            user: {
              user_id: reqUser.user_id
            }
          }
        },
        select: {
          credit_transaction_id: true,
          transaction_type: true,
          before_balance: true,
          after_balance: true,
          amount: true,
          created_at: true
        },
        take: 10,
        skip: (page - 1) * 10
      }
    )

    return {
      status: true,
      message: "Transaction Fetch Successfully",
      transactions
    }
  }

  async getUserWallet(dto: GetUserCreditDTO) {
    const user: ReqUser = {
      user_id: dto.user_id,
      email: "requestbyadmin",
      user_type: UserType.DEFAULT
    }

    const { wallet, transactions } = await this.findOne(user)

    return {
      status: true,
      message: "User Wallet Fetch Successfully",
      wallet,
      transactions
    }
  }

  async getUserWalletTransaction(dto: GetUserCreditDTO) {
    const user: ReqUser = {
      user_id: dto.user_id,
      email: "requestbyadmin",
      user_type: UserType.DEFAULT
    }

    const { transactions } = await this.findTransaction(user, dto.page_no)

    return {
      status: true,
      message: "User Wallet Transactions Fetch Successfully",
      transactions
    }
  }

  async addCreditInWalletAdmin(dto: AddCreditWalletDTO) {
    const user: ReqUser = {
      user_id: dto.user_id,
      email: "requestbyadmin",
      user_type: UserType.DEFAULT
    }

    const createCreditDto: CreateCreditDto = {
      amount: dto.amount,
      transaction_type: CreditTransactionType.ADMIN_CREDIT,
      idempotency_key: dto.idempotency_key
    }

    const { wallet } = await this.create(user, createCreditDto)

    return {
      status: true,
      message: "Credit Added Successfully",
      wallet
    }
  }


  update(id: number, updateCreditDto: UpdateCreditDto) {
    return `This action updates a #${id} credit`;
  }

  remove(id: number) {
    return `This action removes a #${id} credit`;
  }
}
