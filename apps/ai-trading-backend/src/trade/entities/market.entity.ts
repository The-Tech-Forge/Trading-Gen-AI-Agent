import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Exchange } from "./exchange.entity.js";

@Entity()
export class Market {
    @PrimaryGeneratedColumn('uuid')
    market_id: string

    @Column({ unique: true })
    market_name: string

    @Column({ unique: true })
    market_symbol: string

    @Column()
    description: string

    @Column()
    is_active: boolean

    @OneToMany(() => Exchange, (exchange) => exchange.market)
    exchanges: Exchange[]

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date
}