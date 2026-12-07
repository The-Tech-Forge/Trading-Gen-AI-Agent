import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Market } from './entities/market.entity.js';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { AddMarketDTO, UpdateMarketDTO } from './dto/market.dto.js';
import { UserType } from '../users/entities/user.entity.js';
import { SyncExchange, GetExchange, AddExchange } from './dto/exchange.dto.js';
import { Exchange } from './entities/exchange.entity.js';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class TradeService {
    constructor(
        @InjectRepository(Market) private readonly marketRepo: Repository<Market>,
        @InjectRepository(Exchange) private readonly exchangeRepo: Repository<Exchange>,

        private readonly httpService: HttpService
    ) { }

    async addMarket(dto: AddMarketDTO) {
        const market = await this.marketRepo.findOne({
            where: [
                {
                    market_symbol: dto.market_symbol,
                },
                {
                    market_name: dto.market_name,
                },
            ],
        });

        if (market) {
            throw new ConflictException("Market with same name or symbol already exist")
        }

        await this.marketRepo.save({
            market_name: dto.market_name,
            market_symbol: dto.market_symbol,
            description: dto.description,
            is_active: dto.is_active,
        });

        const { markets } = await this.getMarkets(UserType.ADMIN)

        return {
            success: true,
            message: "Market added successfully",
            markets
        };
    }

    async updateMarket(dto: UpdateMarketDTO) {
        const market = await this.marketRepo.findOne({
            where: {
                market_id: dto.market_id
            }
        })

        if (!market) {
            throw new ConflictException("Market not found")
        }

        const marketByNameAndSymbol = await this.marketRepo.findOne({
            where: [
                {
                    market_symbol: dto.market_symbol,
                },
                {
                    market_name: dto.market_name,
                },
            ],
        });

        if (marketByNameAndSymbol && marketByNameAndSymbol.market_id !== dto.market_id) {
            throw new ConflictException("Market with same name or symbol already exist")
        }

        await this.marketRepo.save({
            ...market,
            market_name: dto.market_name,
            market_symbol: dto.market_symbol,
            description: dto.description,
            is_active: dto.is_active,
        });

        const { markets } = await this.getMarkets(UserType.ADMIN)

        return {
            success: true,
            message: "Market updated successfully",
            markets
        };

    }

    async getMarkets(user_type: UserType) {
        const isAdmin = user_type === UserType.ADMIN;
        const markets = await this.marketRepo.find({
            where: isAdmin ? {} : { is_active: true },
            order: {
                created_at: 'DESC',
            },
        });

        return {
            success: true,
            message: "Markets fetched successfully",
            markets: markets
        };
    }

    async getExchangeFrom12Data(api: string) {
        const response = await firstValueFrom(
            this.httpService.get(
                `https://api.twelvedata.com/${api}`,
                {
                    params: {
                        apiKey: process.env.TWELVE_DATA_API_KEY
                    }
                }
            )
        )

        return response.data
    }

    async getStockExchange(): Promise<SyncExchange[]> {
        const stockExchange = await this.getExchangeFrom12Data('exchanges')
        const newStockExchange: SyncExchange[] = stockExchange.data.map((exchange) => {
            return {
                exchange_code: exchange.code,
                exchange_name: exchange.name,
                exchange_title: exchange.title,
                country: exchange.country,
                timezone: exchange.timezone,
            }
        })
        return newStockExchange
    }

    async getCryptoExchange(): Promise<SyncExchange[]> {
        const cryptoExchange = await this.getExchangeFrom12Data('cryptocurrency_exchanges')
        const newCryptoExchange: SyncExchange[] = cryptoExchange.data.map((exchange) => {
            return {
                exchange_code: exchange.name,
                exchange_name: exchange.name,
                exchange_title: exchange.name,
                country: exchange.name,
                timezone: exchange.name,
            }
        })
        return newCryptoExchange
    }

    async getForexExchange() {
        return [
            {
                exchange_code: "FOREX",
                exchange_name: "FOREX",
                exchange_title: "Forex",
                country: "World",
                timezone: "UTC",
            },
        ]
    }

    async getCommodityExchange(): Promise<SyncExchange[]> {
        return [
            // India
            {
                exchange_code: "MCX",
                exchange_name: "MCX",
                exchange_title: "Multi Commodity Exchange of India",
                country: "India",
                timezone: "Asia/Kolkata",
            },
            {
                exchange_code: "NCDEX",
                exchange_name: "NCDEX",
                exchange_title: "National Commodity and Derivatives Exchange",
                country: "India",
                timezone: "Asia/Kolkata",
            },

            // United States
            {
                exchange_code: "CME",
                exchange_name: "CME",
                exchange_title: "Chicago Mercantile Exchange",
                country: "United States",
                timezone: "America/Chicago",
            },
            {
                exchange_code: "NYMEX",
                exchange_name: "NYMEX",
                exchange_title: "New York Mercantile Exchange",
                country: "United States",
                timezone: "America/New_York",
            },
            {
                exchange_code: "COMEX",
                exchange_name: "COMEX",
                exchange_title: "Commodity Exchange",
                country: "United States",
                timezone: "America/New_York",
            },
        ];
    }

    async addExchange(dto: AddExchange) {
        const market = await this.marketRepo.findOne({
            where: {
                market_id: dto.market_id
            }
        })

        if (!market) {
            throw new ConflictException("Market not found")
        }

        let exchanges: SyncExchange[] = []

        switch (market.market_symbol) {
            case "STOCK":
                exchanges = await this.getStockExchange()
                break;
            case "CRYPTO":
                exchanges = await this.getCryptoExchange()
                break;
            case "FOREX":
                exchanges = await this.getForexExchange()
                break;
            case "COMMODITY":
                exchanges = await this.getCommodityExchange()
                break;
            default:
                throw new BadRequestException("Invalid market symbol" + market.market_symbol)
        }

        await this.syncExchange(dto.market_id, exchanges)

        return {
            success: true,
            message: "Exchanges added successfully",
        }

    }


    async syncExchange(market_id: string, dto: SyncExchange[]) {
        const market = await this.marketRepo.findOne({
            where: {
                market_id: market_id
            }
        })

        if (!market) {
            throw new ConflictException("Market not found")
        }

        await this.exchangeRepo.upsert(
            dto.map((exchange) => ({
                exchange_code: exchange.exchange_code,
                exchange_name: exchange.exchange_name,
                exchange_title: exchange.exchange_title,
                country: exchange.country,
                timezone: exchange.timezone,
                market: {
                    market_id: market_id,
                }
            })),
            ["exchange_code"]
        )

        return {
            success: true,
            message: "Exchanges added successfully",
        };
    }

    async getExchange(user_type: UserType, dto: GetExchange) {
        const isAdmin = user_type === UserType.ADMIN;

        const { page, limit, search, market_id, country } = dto;

        const where: FindOptionsWhere<Exchange>[] = [];

        const baseCondition: FindOptionsWhere<Exchange> = {
            ...(isAdmin ? {} : { is_active: true }),
            ...(market_id ? { market: { market_id } } : {}),
            ...(country ? { country: ILike(`%${country}%`) } : {}),
        };

        if (search) {
            where.push(
                {
                    ...baseCondition,
                    exchange_name: ILike(`%${search}%`),
                },
                {
                    ...baseCondition,
                    exchange_title: ILike(`%${search}%`),
                },
                {
                    ...baseCondition,
                    exchange_code: ILike(`%${search}%`),
                },
            );
        } else {
            where.push(baseCondition);
        }

        const [data, total] = await this.exchangeRepo.findAndCount({
            where,
            select: {
                exchange_id: true,
                exchange_code: true,
                exchange_name: true,
                exchange_title: true,
                country: true,
                timezone: true,
            },
            order: {
                exchange_name: 'ASC',
            },
            skip: (page - 1) * limit,
            take: limit,
        });

        return {
            status: true,
            message: 'Exchanges fetched successfully',
            data,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
}
