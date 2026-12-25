import { IsBoolean, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { PortfolioType } from "../entities/portfolio.entity.js";
import { PortfolioAccountType } from "../entities/portfolio-account.entity.js";
import { PostionSide } from "../entities/portfolio-postion.entity.js";


export class CreatePortfolioDto {
    @IsString()
    @IsNotEmpty()
    portfolio_name: string

    @IsString()
    @IsNotEmpty()
    portfolio_type: PortfolioType

    @IsString()
    @IsNotEmpty()
    basy_currency: string
}

export class UpdatePortfolioDto extends CreatePortfolioDto {

    @IsNumber()
    @IsNotEmpty()
    portfolio_id: number

    @IsBoolean()
    @IsNotEmpty()
    is_active: boolean
}

export class CreatePortfolioAccountDTO {
    @IsNumber()
    @IsNotEmpty()
    portfolio_id: number

    @IsString()
    @IsNotEmpty()
    account_name: string

    @IsString()
    @IsNotEmpty()
    portfolio_account_type: PortfolioAccountType

    @IsString()
    @IsNotEmpty()
    initial_balance: string

    @IsString()
    @IsNotEmpty()
    currency: string
}

export class UpdatePortfolioAccountDTO extends CreatePortfolioAccountDTO {
    @IsNumber()
    @IsNotEmpty()
    portfolio_account_id: number

    @IsBoolean()
    @IsNotEmpty()
    is_active: boolean
}

export class AddPortfolioBalance {
    @IsNumber()
    @IsNotEmpty()
    portfolio_account_id: number

    @IsString()
    @IsNotEmpty()
    asset_id: string

    @IsString()
    @IsNotEmpty()
    position_side: PostionSide

}