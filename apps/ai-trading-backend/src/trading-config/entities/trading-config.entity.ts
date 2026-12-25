import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/entities/user.entity.js";
import { TradingTimeframe } from "./trading-timeframe.entity.js";
import { TradingRisk } from "./trading-risk.entity.js";
import type { Relation } from "typeorm";
import { PortfolioPosition } from "../../portfolio/entities/portfolio-postion.entity.js";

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

    @OneToOne(() => PortfolioPosition, (pp) => pp.trading_config)
    @JoinColumn({ name: "portfolio_position_id" })
    portfolio_position: Relation<PortfolioPosition>

    @ManyToOne(() => User)
    @JoinColumn({ name: "user_id" })
    user: User

    @Column({
        type: "enum",
        enum: TradingStyle,
    })
    trading_style: TradingStyle

    @OneToMany(() => TradingTimeframe, (tt) => tt.trading_config)
    trading_timeframe: Relation<TradingTimeframe[]>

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

    @Column()
    max_leverage: string;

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