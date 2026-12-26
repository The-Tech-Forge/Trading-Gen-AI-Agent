import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TradingConfig } from "./trading-config.entity.js";
import type { Relation } from "typeorm";

export enum Timeframe {
    MIN_15 = "15min",
    MIN_30 = "30min",
    HOUR_1 = "1h",
    HOUR_2 = "2h",
    HOUR_4 = "4h",
    DAY_1 = "1d",
}

export enum TimeframePurpose {
    ENTRY = "ENTRY",
    TREND = "TREND",
    MARKET_DIRECTION = "MARKET_DIRECTION"
}

@Entity()
export class TradingTimeframe {
    @PrimaryGeneratedColumn()
    trading_timeframe_id: number

    @Column({
        type: "enum",
        enum: Timeframe,
    })
    timeframe: Timeframe

    @Column({
        type: "enum",
        enum: TimeframePurpose
    })
    timeframe_purpose: TimeframePurpose

    @ManyToOne(() => TradingConfig)
    @JoinColumn({ name: "trading_config_id" })
    trading_config: Relation<TradingConfig>

}