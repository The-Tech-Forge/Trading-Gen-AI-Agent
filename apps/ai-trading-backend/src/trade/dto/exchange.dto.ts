import { Type } from "class-transformer";
import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from "class-validator";

export class AddExchange {
    @IsString()
    @IsNotEmpty()
    market_id: string
}

export class SyncExchange {
    @IsString()
    @IsNotEmpty()
    exchange_title: string

    @IsString()
    @IsNotEmpty()
    exchange_name: string

    @IsString()
    @IsNotEmpty()
    exchange_code: string

    @IsString()
    @IsNotEmpty()
    country: string

    @IsString()
    @IsNotEmpty()
    timezone: string
}

export class GetExchange {
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @IsNotEmpty()
    page: number

    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(100)
    @IsNotEmpty()
    limit: number

    @IsString()
    @IsOptional()
    search: string

    @IsString()
    @IsOptional()
    market_id: string

    @IsString()
    @IsOptional()
    country: string
}