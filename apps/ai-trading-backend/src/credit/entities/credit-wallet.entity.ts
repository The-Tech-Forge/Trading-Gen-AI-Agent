import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../../users/entities/user.entity.js";
import { CreditTransaction } from "./credit-transaction.entity.js";
import { AgentExecutionTransaction } from "./agent-execution-transaction.entity.js";
import { AgentCreditReservation } from "./agent-credit-reservation.entity.js";

@Entity()
export class CreditWallet {
    @PrimaryGeneratedColumn('uuid')
    credit_wallet_id: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    balance: string

    @OneToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user: User

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @OneToMany(() => CreditTransaction, (ct) => ct.credit_wallet)
    credit_transaction: CreditTransaction[]

    @OneToMany(() => AgentExecutionTransaction, (aet) => aet.credit_wallet)
    agent_execution_transaction: AgentExecutionTransaction[]

    @OneToMany(() => AgentCreditReservation, (acr) => acr.actual_credits)
    agent_credit_reservation: AgentCreditReservation[]

}
