import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { PortfolioAccount } from "./portfolio-account.entity.js";
import { PortfolioBalances } from "./portfolio-balances.entity.js";

export enum PortfolioTransactionType {
    DEPOSIT = 'DEPOSIT',
    WITHDRAWAL = 'WITHDRAWAL',
    BUY = 'BUY',
    SELL = 'SELL',
    FEE = 'FEE',
    ADJUSTMENT = 'ADJUSTMENT',
}

export enum TransactionStatus {
    PENDING = 'PENDING',
    INPROGRESS = 'INPROGRESS',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
}


@Entity()
export class PortfolioTransaction {
    @PrimaryGeneratedColumn()
    portfolio_transaction_id: number

    @ManyToOne(() => PortfolioAccount, { nullable: true })
    @JoinColumn({ name: "portfolio_account_id" })
    portfolio_account: PortfolioAccount

    @ManyToOne(() => PortfolioBalances, { nullable: true })
    @JoinColumn({ name: "portfolio_balance_id" })
    portfolio_balance: PortfolioBalances

    @Column({ type: 'enum', enum: PortfolioTransactionType })
    type: PortfolioTransactionType

    @Column({
        type: 'decimal',
        precision: 20,
        scale: 10
    })
    amount: string

    @Column()
    currency: string

    @Column({ nullable: true })
    quantity: number

    @Column({ type: "enum", enum: TransactionStatus })
    transaction_status: TransactionStatus

    @CreateDateColumn()
    created_at: Date

}