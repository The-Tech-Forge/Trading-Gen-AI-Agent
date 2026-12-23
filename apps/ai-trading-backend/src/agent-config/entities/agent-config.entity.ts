import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Assets } from "../../trade/entities/assets.entity.js";
import { User } from "../../users/entities/user.entity.js";
import { Agent } from "./agent.entity.js";

@Entity()
export class AgentConfig {
    @PrimaryGeneratedColumn()
    agent_config_id: number

    @Column()
    agent_config_name: string

    @ManyToOne(() => Assets)
    @JoinColumn({ name: "assets_id" })
    asset: Assets

    @ManyToOne(() => User)
    @JoinColumn({ name: "user_id" })
    user: User

    @OneToMany(() => Agent, (agent) => agent.agent_config)
    agents: Agent[]
}
