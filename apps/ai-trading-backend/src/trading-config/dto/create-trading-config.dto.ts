import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from "class-validator";
import { DayOfWeek, TradingDirection, TradingStyle } from "../entities/trading-config.entity.js";
import { Timeframe, TimeframePurpose } from "../entities/trading-timeframe.entity.js";
import { Type } from "class-transformer";

export class CreateTradingConfigDto {
    @IsNotEmpty()
    @IsString()
    asset_id: string

    @IsNotEmpty()
    @IsNumber()
    portfolio_account_id: number

    @IsString()
    @IsNotEmpty()
    trading_style: TradingStyle

    @IsArray()
    @IsNotEmpty()
    trading_timeframes: { timeframe: Timeframe, timeframe_purpose: TimeframePurpose }[]

    @IsString()
    @IsNotEmpty()
    trading_direction: TradingDirection

    @IsArray()
    @IsNotEmpty()
    trading_days: DayOfWeek[]

    @IsString()
    @IsNotEmpty()
    trading_start_time: string

    @IsString()
    @IsNotEmpty()
    trading_end_time: string

    @IsString()
    @IsNotEmpty()
    timezone: string

    @IsString()
    @IsNotEmpty()
    allocated_capital: string

    @IsString()
    @IsNotEmpty()
    max_risk_per_trade_percentage: string

    @IsString()
    @IsNotEmpty()
    max_daily_loss_percentage: string

    @IsNumber()
    @IsNotEmpty()
    max_open_positions: number

    @IsNumber()
    @IsNotEmpty()
    max_trades_per_day: number

    @IsString()
    @IsNotEmpty()
    max_portfolio_exposure_percentage: string

    @IsString()
    @IsNotEmpty()
    default_stop_loss_percentage: string

    @IsString()
    @IsNotEmpty()
    default_take_profit_percentage: string

    @IsBoolean()
    @IsNotEmpty()
    allow_market_orders: boolean

    @IsBoolean()
    @IsNotEmpty()
    allow_limit_orders: boolean

    @IsBoolean()
    @IsNotEmpty()
    allow_short_selling: boolean

    @IsBoolean()
    @IsNotEmpty()
    allow_leverage: boolean

    @IsString()
    @IsOptional()
    max_leverage: string | null

    @IsBoolean()
    @IsNotEmpty()
    avoid_high_volatility: boolean

    @IsBoolean()
    @IsNotEmpty()
    avoid_major_news: boolean

    @IsBoolean()
    @IsNotEmpty()
    notify_trade_opportunity: boolean

    @IsBoolean()
    @IsNotEmpty()
    notify_trade_executed: boolean

    @IsBoolean()
    @IsNotEmpty()
    notify_trade_rejected: boolean

    @IsBoolean()
    @IsNotEmpty()
    notify_stop_loss: boolean

    @IsBoolean()
    @IsNotEmpty()
    notify_daily_summary: boolean

    @IsBoolean()
    @IsNotEmpty()
    notify_agent_errors: boolean
}

export class TradingTimeframeDTO {
    @IsOptional()
    @IsNumber()
    trading_timeframe_id: number

    @IsString()
    @IsNotEmpty()
    timeframe: Timeframe

    @IsString()
    @IsNotEmpty()
    timeframe_purpose: TimeframePurpose

    @IsString()
    @IsNotEmpty()
    action: "create" | "update" | "delete"
}

export class UpdateTradingConfigDTO extends CreateTradingConfigDto {
    @IsNotEmpty()
    @IsNumber()
    trading_config_id: number;

    @IsArray()
    @IsNotEmpty()
    @ValidateNested({ each: true })
    @Type(() => TradingTimeframeDTO)
    declare trading_timeframes: TradingTimeframeDTO[];
}