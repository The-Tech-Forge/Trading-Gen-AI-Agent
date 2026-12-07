import { IsBoolean, IsNotEmpty, IsString } from "class-validator";

export class AddMarketDTO {
    @IsString()
    @IsNotEmpty()
    market_name: string

    @IsString()
    @IsNotEmpty()
    market_symbol: string

    @IsString()
    @IsNotEmpty()
    description: string

    @IsBoolean()
    @IsNotEmpty()
    is_active: boolean
}

export class UpdateMarketDTO extends AddMarketDTO {
    @IsString()
    @IsNotEmpty()
    market_id: string
}