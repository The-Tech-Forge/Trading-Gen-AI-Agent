import { IsBoolean, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { PortfolioType } from "../entities/portfolio.entity.js";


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