import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Portfolio } from "./portfolio.entity.js";

export enum PortfolioAccountType {
    SPOT = 'SPOT',
    MARGIN = 'MARGIN',
    FUTURES = 'FUTURES',
    OPTIONS = 'OPTIONS',
}

@Entity()
export class PortfolioAccount {
    @PrimaryGeneratedColumn()
    portfolio_account_id: number

    @Column()
    account_name: string

    @Column({ type: 'enum', enum: PortfolioAccountType })
    account_type: PortfolioAccountType

    @Column({ nullable: true })
    broker_connection_id: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    initial_balance: string

    @Column()
    currency: string

    @Column()
    is_active: boolean

    @ManyToOne(() => Portfolio)
    @JoinColumn({ name: 'portfolio_id' })
    portfolio: Portfolio

}