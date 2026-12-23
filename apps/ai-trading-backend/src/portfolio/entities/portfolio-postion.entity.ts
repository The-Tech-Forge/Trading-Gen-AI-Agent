import { JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { PortfolioAccount } from "./portfolio-account.entity.js";
import { Assets } from "../../trade/entities/assets.entity.js";

export class PortfolioPosition {
    @PrimaryGeneratedColumn()
    portfolio_position_id: number

    @OneToOne(() => PortfolioAccount)
    @JoinColumn({ name: "portfolio_account_id" })
    portfolio_account: PortfolioAccount

    @ManyToOne(() => Assets)
    @JoinColumn({ name: "asset_id" })
    asset: Assets


}