import { Column, CreateDateColumn, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { PortfolioAccount } from "./portfolio-account.entity.js";
import { Assets } from "../../trade/entities/assets.entity.js";

export enum PostionSide {
    LONG = 'LONG',
    SHORT = 'SHORT'
}

export class PortfolioPosition {
    @PrimaryGeneratedColumn()
    portfolio_position_id: number

    @ManyToOne(() => PortfolioAccount)
    @JoinColumn({ name: "portfolio_account_id" })
    portfolio_account: PortfolioAccount

    @ManyToOne(() => Assets)
    @JoinColumn({ name: "asset_id" })
    asset: Assets

    @Column({ type: 'enum', enum: PostionSide })
    position_side: PostionSide

    @Column({
        type: 'decimal',
        precision: 30,
        scale: 10,
        default: 0,
    })
    quantity: string;

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10
    })
    average_entry_price: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10
    })
    invested_amount: string

    @Column({
        type: 'decimal',
        precision: 20,
        scale: 10
    })
    realized_pnl: string

    @Column({
        type: 'decimal',
        precision: 20,
        scale: 10
    })
    unrealized_pnl: string

    @CreateDateColumn()
    opened_at: Date

    @UpdateDateColumn()
    last_updated: Date

    @Column({ default: false })
    is_closed: boolean
}