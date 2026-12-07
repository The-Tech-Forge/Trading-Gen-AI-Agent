import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from "typeorm";

import { Market } from "./market.entity.js";
import { Assets } from "./assets.entity.js";


@Entity()
export class Exchange {
    @PrimaryGeneratedColumn('uuid')
    exchange_id: string

    @Column()
    exchange_title: string

    @Column()
    exchange_name: string

    @Column({ unique: true })
    exchange_code: string

    @Column()
    country: string

    @Column()
    timezone: string

    @Column({ default: true })
    is_active: boolean

    @ManyToOne(() => Market)
    @JoinColumn({ name: 'market_id' })
    market: Relation<Market>

    @OneToMany(() => Assets, (a) => a.exchange)
    assets: Assets[]

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date
}