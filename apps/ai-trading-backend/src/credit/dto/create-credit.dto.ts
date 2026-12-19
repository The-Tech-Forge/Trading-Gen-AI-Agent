import { IsNotEmpty, IsString, IsNumberString, Matches, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { CreditTransactionType } from '../entities/credit-transaction.entity.js';

export class CreateCreditDto {
    @IsNotEmpty()
    @IsNumberString()
    @Matches(/^\d+(\.\d{1,10})?$/, {
        message: 'amount must be a valid positive decimal number with up to 10 decimal places',
    })
    amount: string;

    @IsString()
    @IsNotEmpty()
    transaction_type: CreditTransactionType

    @IsString()
    @IsNotEmpty()
    idempotency_key: string
}


export class GetUserCreditDTO {
    @IsString()
    @IsNotEmpty()
    user_id: string

    @IsNumber()
    @IsOptional()
    page_no?: number
}

export class AddCreditWalletDTO {
    @IsString()
    @IsNotEmpty()
    user_id: string

    @IsNotEmpty()
    @IsNumberString()
    @Matches(/^\d+(\.\d{1,10})?$/, {
        message: 'amount must be a valid positive decimal number with up to 10 decimal places',
    })
    amount: string;

    @IsString()
    @IsNotEmpty()
    idempotency_key: string
}