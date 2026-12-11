import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Assets } from "./assets.entity.js";
import type { Relation } from "typeorm";

@Entity()
@Index(
    "UQ_time_series_asset_interval_datetime",
    ["asset", "interval", "datetime"],
    { unique: true },
)
export class TimeSeries {
    @PrimaryGeneratedColumn()
    time_series_id: number

    @Column({ type: 'timestamp' })
    datetime: string

    @Column()
    interval: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    open: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    high: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    low: string

    @Column({
        type: "decimal",
        precision: 20,
        scale: 10,
    })
    close: string

    @Column({
        type: "bigint",
        nullable: true
    })
    volume: string

    @ManyToOne(() => Assets)
    @JoinColumn({ name: 'asset_id' })
    asset: Relation<Assets>
}