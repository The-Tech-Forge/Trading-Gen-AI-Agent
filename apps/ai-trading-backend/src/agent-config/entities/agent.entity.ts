import { AgentType } from "@app/shared-utils/enum/AgentType.js";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { AIModel } from "../../ai-model/entities/ai-model.entity.js";
import { AgentConfig } from "./agent-config.entity.js";
import type { Relation } from "typeorm";

@Entity()
export class Agent {
    @PrimaryGeneratedColumn()
    agent_id: number

    @Column()
    agent_type: AgentType

    @Column()
    is_active: boolean

    @ManyToOne(() => AIModel)
    @JoinColumn({ name: 'ai_model_id' })
    ai_model: Relation<AIModel>

    @ManyToOne(() => AgentConfig)
    @JoinColumn({ name: 'agent_config_id' })
    agent_config: Relation<AgentConfig>
}