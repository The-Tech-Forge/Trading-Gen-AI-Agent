import { Type } from "class-transformer"
import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from "class-validator"
import { InstrumentType } from "../entities/assets.entity.js"

export class StockAsset {
    symbol: string
    name: string
    currency: string
    exchange: string
    mic_code: string
    country: string
    type: string
    figi_code: string | null
    cfi_code: string | null
}

export class CryptoAsset {
    symbol: string
    currency_base: string
    currency_quote: string
}

export class ForexAsset {
    symbol: string
    currency_base: string
    currency_quote: string
    currency_group: string
}

export class CommodityAssets {
    symbol: string
    name: string
    category: string
    description: string
}

export class GetAssets {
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
    exchange_id: string

    @IsString()
    @IsOptional()
    instrument_type: InstrumentType
}

export class GetTimeSeriesDTO {
    symbol: string
    interval: string
    outputsize: number
    date?: string
}

export class SyncTimeSeriesDTO {
    @IsString()
    @IsNotEmpty()
    asset_id: string

    @IsString()
    @IsNotEmpty()
    interval: string

    @Type(() => Number)
    @IsNumber()
    @IsNotEmpty()
    outputsize: number

    @IsString()
    @IsOptional()
    date?: string
}
