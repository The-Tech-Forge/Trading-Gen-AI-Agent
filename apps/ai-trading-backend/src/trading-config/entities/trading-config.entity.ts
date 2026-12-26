import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/entities/user.entity.js";
import { TradingTimeframe } from "./trading-timeframe.entity.js";
import { TradingRisk } from "./trading-risk.entity.js";
import type { Relation } from "typeorm";
import { Assets } from "../../trade/entities/assets.entity.js";
import { PortfolioAccount } from "../../portfolio/entities/portfolio-account.entity.js";

export enum TradingStyle {
    Scalping = "Scalping",
    DayTrading = "DayTrading",
    Swing_Trading = "Swing_Trading",
    Position_Trading = "Position_Trading"
}

export enum TradingDirection {
    LONG_ONLY, SHORT_ONLY, BOTH
}

export enum TradingMode {
    MANUAL, AUTOMATIC
}

export enum DayOfWeek {
    MON = 'mon',
    TUE = 'tue',
    WED = 'wed',
    THU = 'thu',
    FRI = 'fri',
    SAT = 'sat',
    SUN = 'sun',
}


@Entity()
export class TradingConfig {
    @PrimaryGeneratedColumn()
    trading_config_id: number

    @ManyToOne(() => User)
    @JoinColumn({ name: "user_id" })
    user: User

    @ManyToOne(() => Assets)
    @JoinColumn({ name: "asset_id" })
    asset: Assets

    @ManyToOne(() => PortfolioAccount)
    @JoinColumn({ name: "portfolio_account_id" })
    portfolio_account: PortfolioAccount

    @Column({
        type: "enum",
        enum: TradingStyle,
    })
    trading_style: TradingStyle

    @OneToMany(() => TradingTimeframe, (tt) => tt.trading_config)
    trading_timeframes: Relation<TradingTimeframe[]>

    @Column({
        type: "enum",
        enum: TradingDirection,
    })
    trading_direction: TradingDirection

    @Column({
        type: 'enum',
        enum: DayOfWeek,
        array: true,
        default: [],
    })
    trading_days: DayOfWeek[];

    @Column({ type: "time" })
    trading_start_time: string

    @Column({ type: "time" })
    trading_end_time: string

    @Column()
    timezone: string

    @OneToOne(() => TradingRisk)
    @JoinColumn({ name: "trading_risk_id" })
    trading_risk: TradingRisk

    @Column({
        type: "enum",
        enum: TradingMode,
    })
    trading_mode: TradingMode

    @Column()
    allow_market_orders: boolean;

    @Column()
    allow_limit_orders: boolean;

    @Column()
    allow_short_selling: boolean;

    @Column()
    allow_leverage: boolean;

    @Column({
        type: "decimal",
        precision: 5,
        scale: 2,
        nullable: true
    })
    max_leverage: string | null;

    @Column()
    avoid_high_volatility: boolean;

    @Column()
    avoid_major_news: boolean;

    @Column()
    notify_trade_opportunity: boolean

    @Column()
    notify_trade_executed: boolean

    @Column()
    notify_trade_rejected: boolean

    @Column()
    notify_stop_loss: boolean

    @Column()
    notify_daily_summary: boolean

    @Column()
    notify_agent_errors: boolean
}