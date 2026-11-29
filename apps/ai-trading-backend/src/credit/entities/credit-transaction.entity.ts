import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from "typeorm";
import { CreditWallet } from "./credit-wallet.entity.js";

export enum CreditTransactionType {
    PURCHASE = 'PURCHASE',
    ADMIN_CREDIT = 'ADMIN_CREDIT'
}

@Entity()
export class CreditTransaction {
    @PrimaryGeneratedColumn()
    credit_transaction_id: number

    @Column({ type: 'enum', enum: CreditTransactionType })
    transaction_type: CreditTransactionType

    @Column()
    before_balance: number

    @Column()
    amount: number

    @Column()
    after_balance: number

    @Column()
    idempotency_key: string

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @ManyToOne(() => CreditWallet, (cw) => cw.credit_transaction)
    @JoinColumn({ name: "credit_wallet_id" })
    credit_wallet: Relation<CreditWallet>
}