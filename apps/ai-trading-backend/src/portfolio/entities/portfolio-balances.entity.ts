import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { PortfolioAccount } from "./portfolio-account.entity.js";
import type { Relation } from "typeorm";

@Entity()
export class PortfolioBalances {
    @PrimaryGeneratedColumn()
    portfolio_balence_id: number

    @Column({
        type: 'decimal',
        precision: 20,
        scale: 10
    })
    available_balance: string

    @Column({
        type: 'decimal',
        precision: 20,
        scale: 10
    })
    reserved_balance: string

    @Column({
        type: 'decimal',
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

    @Column({
        type: 'decimal',
        precision: 20,
        scale: 10
    })
    total_equity: string

    @OneToOne(() => PortfolioAccount)
    @JoinColumn({ name: "portfolio_account_id" })
    portfolio_account: Relation<PortfolioAccount>

    @UpdateDateColumn()
    updated_at: Date
}