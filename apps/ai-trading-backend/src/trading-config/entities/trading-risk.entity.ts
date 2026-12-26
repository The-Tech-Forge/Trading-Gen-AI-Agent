import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { TradingConfig } from "./trading-config.entity.js";
import type { Relation } from "typeorm";

@Entity()
export class TradingRisk {
    @PrimaryGeneratedColumn()
    trading_risk_id: number

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10
    })
    allocated_capital: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10
    })
    max_risk_per_trade_percentage: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10
    })
    max_daily_loss_percentage: string

    @Column()
    max_open_positions: number

    @Column()
    max_trades_per_day: number

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10
    })
    max_portfolio_exposure_percentage: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10
    })
    default_stop_loss_percentage: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10
    })
    default_take_profit_percentage: string

    @OneToOne(() => TradingConfig)
    @JoinColumn({ name: "trading_config_id" })
    trading_config: Relation<TradingConfig>
}