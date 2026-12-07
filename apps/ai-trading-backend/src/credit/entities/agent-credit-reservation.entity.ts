import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { CreditWallet } from "./credit-wallet.entity.js";
import type { Relation } from "typeorm";


export enum CreditReservationStatus {
    RESERVED = 'RESERVED',
    SETTLED = 'SETTLED',
    RELEASED = 'RELEASED',
    FAILED = 'FAILED',
}

@Entity()
export class AgentCreditReservation {
    @PrimaryGeneratedColumn()
    agent_credit_reservation_id: number

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    reserved_credits: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    actual_credits: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    released_credits: string

    @Column()
    agent_execution_id: number

    @Column({ type: 'enum', enum: CreditReservationStatus })
    status: CreditReservationStatus

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @ManyToOne(() => CreditWallet)
    @JoinColumn({ name: 'credit_wallet_id' })
    credit_wallet: Relation<CreditWallet>
}
