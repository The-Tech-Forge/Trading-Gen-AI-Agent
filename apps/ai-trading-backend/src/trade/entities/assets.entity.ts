import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
    Index,
    OneToMany,
} from "typeorm";

import type { Relation } from "typeorm";
import { Exchange } from "./exchange.entity.js";
import { TimeSeries } from "./time-series.entity.js";

export enum InstrumentType {
    STOCK = "STOCK",
    CRYPTO = "CRYPTO",
    FOREX = "FOREX",
    COMMODITY = "COMMODITY",
}

@Entity("assets")
@Index(["asset_symbol", "instrument_type"])
@Index("UQ_assets_exchange_symbol", ["exchange", "asset_symbol"], {
    unique: true,
})
export class Assets {
    @PrimaryGeneratedColumn('uuid')
    asset_id: string;

    @Column({ type: "varchar", length: 150 })
    asset_name: string;

    @Column({ type: "varchar", length: 50 })
    asset_symbol: string;

    @Column({
        type: "enum",
        enum: InstrumentType,
    })
    instrument_type: InstrumentType;

    // Currency information
    @Column({ type: "varchar", length: 20, nullable: true })
    currency: string | null;

    @Column({ type: "varchar", length: 50, nullable: true })
    base_currency: string | null;

    @Column({ type: "varchar", length: 50, nullable: true })
    quote_currency: string | null;

    // Asset classification
    @Column({ type: "varchar", length: 100, nullable: true })
    category: string | null;

    @Column({ type: "varchar", length: 100, nullable: true })
    asset_type: string | null;

    @Column({ type: "text", nullable: true })
    description: string | null;

    @Column({ nullable: true })
    mic_code: string | null

    @Column({ type: "varchar", length: 100, nullable: true })
    country: string | null;

    @Column({ type: "varchar", length: 100, nullable: true })
    currency_group: string | null;


    @Column({ type: "boolean", default: true })
    is_active: boolean;

    @ManyToOne(() => Exchange, {
        nullable: true,
    })
    @JoinColumn({ name: "exchange_id" })
    exchange: Relation<Exchange> | null;

    @OneToMany(() => TimeSeries, (timeSeries) => timeSeries.asset)
    time_series: TimeSeries[]

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}