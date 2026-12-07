import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from "typeorm";
import { AIModelPricing } from "../../ai-model/entities/ai-model-pricing.entity.js";
import { CreditWallet } from "./credit-wallet.entity.js";
import { AIModel } from "../../ai-model/entities/ai-model.entity.js";
import { AgentType } from "@app/shared-utils/enum/AgentType.js"


@Entity()
export class AgentExecutionTransaction {
    @PrimaryGeneratedColumn()
    agent_execution_transaction_id: number

    @Column()
    input_token: number

    @Column()
    output_token: number

    @Column({ type: 'enum', enum: AgentType })
    agent_type: AgentType

    @OneToMany(() => AIModelPricing, ai => ai.agent_execution_transaction)
    @JoinColumn({ name: "ai_model_pricing_id" })
    ai_model_pricing: AIModelPricing[]

    @ManyToOne(() => AIModel, (ai) => ai.agent_execution_transaction)
    @JoinColumn({ name: 'ai_model_id' })
    ai_model: Relation<AIModel>

    @Column()
    total_credit_spent: number

    @Column()
    agent_execution_id: number

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @ManyToOne(() => CreditWallet, (cw) => cw.agent_execution_transaction)
    @JoinColumn({ name: "credit_wallet_id" })
    credit_wallet: CreditWallet
}
