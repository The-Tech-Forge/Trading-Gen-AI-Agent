import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Exchange } from "./exchange.entity.js";

export enum InstrumentType {

}

@Entity()
export class Assets {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    asset_name: string

    @Column()
    asset_symbol: string

    @Column()
    instrument_type: InstrumentType

    @Column()
    is_active: boolean

    @ManyToOne(() => Exchange)
    @JoinColumn({ name: 'exchange_id' })
    exchange: Relation<Exchange>
}