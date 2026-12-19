import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from "typeorm";
import { CreditWallet } from "./credit-wallet.entity.js";

export enum CreditTransactionType {
    PURCHASE = 'PURCHASE',
    ADMIN_CREDIT = 'ADMIN_CREDIT'
}
@Index("UQ_credit_transaction_idempotency_key", ["idempotency_key"], {
    unique: true
})
@Entity()
export class CreditTransaction {
    @PrimaryGeneratedColumn()
    credit_transaction_id: number

    @Column({ type: 'enum', enum: CreditTransactionType })
    transaction_type: CreditTransactionType

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    before_balance: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    amount: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    after_balance: string

    @Column({ unique: true })
    idempotency_key: string

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @ManyToOne(() => CreditWallet, (cw) => cw.credit_transaction)
    @JoinColumn({ name: "credit_wallet_id" })
    credit_wallet: Relation<CreditWallet>
}
