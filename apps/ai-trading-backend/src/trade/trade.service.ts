import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Market } from './entities/market.entity.js';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { AddMarketDTO, UpdateMarketDTO } from './dto/market.dto.js';
import { UserType } from '../users/entities/user.entity.js';
import { Exchange } from './entities/exchange.entity.js';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { Assets, InstrumentType } from './entities/assets.entity.js';
import { CommodityAssets, CryptoAsset, ForexAsset, GetAssets, GetTimeSeriesDTO, StockAsset, SyncTimeSeriesDTO } from './dto/assets.dto.js';
import { TimeSeries } from './entities/time-series.entity.js';
import { AddExchange, GetExchange, SyncExchange } from './dto/exchange.dto.js';

@Injectable()
export class TradeService {
    constructor(
        @InjectRepository(Market) private readonly marketRepo: Repository<Market>,
        @InjectRepository(Exchange) private readonly exchangeRepo: Repository<Exchange>,
        @InjectRepository(Assets) private readonly assetsRepo: Repository<Assets>,
        @InjectRepository(TimeSeries) private readonly timeSeriesRepo: Repository<TimeSeries>,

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
            {
                exchange_code: "COMMODITY",
                exchange_name: "Commodity",
                exchange_title: "Commodity Exchange",
                country: "World",
                timezone: "UTC",
            }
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

    async getAssetsFrom12Data(api: string, exchange_code?: string) {
        const response = await firstValueFrom(
            this.httpService.get(
                `https://api.twelvedata.com/${api}`,
                {
                    params: {
                        apiKey: process.env.TWELVE_DATA_API_KEY,
                        ...(exchange_code ? { exchange: exchange_code } : {}),
                    }
                }
            )
        )

        return response.data
    }

    async getStockAssets(exchange_id: string, exchange_code: string) {
        const stockAssets = await this.getAssetsFrom12Data("stocks", exchange_code)
        const assetsData: StockAsset[] = stockAssets.data
        await this.assetsRepo.upsert(
            assetsData.map((asset) => ({
                asset_name: asset.name,
                asset_symbol: asset.symbol,
                instrument_type: InstrumentType.STOCK,
                currency: asset.currency,
                mic_code: asset.mic_code,
                country: asset.country,
                asset_type: asset.type,
                exchange: {
                    exchange_id: exchange_id
                }
            })),
            ["asset_symbol", "exchange"]
        )
    }

    async getCryptoAssets(exchange_id: string, exchange_code: string) {
        const cryptoAssets = await this.getAssetsFrom12Data("cryptocurrencies", exchange_code)
        const assetsData: CryptoAsset[] = cryptoAssets.data
        await this.assetsRepo.upsert(
            assetsData.map((asset) => ({
                asset_name: asset.symbol,
                asset_symbol: asset.symbol,
                base_currency: asset.currency_base,
                quote_currency: asset.currency_quote,
                instrument_type: InstrumentType.CRYPTO,
                exchange: {
                    exchange_id: exchange_id
                }
            })),
            ["asset_symbol", "exchange"]
        )
    }

    async getForexAssets(exchange_id: string) {
        const forexAssets = await this.getAssetsFrom12Data("forex_pairs")
        const assetsData: ForexAsset[] = forexAssets.data
        await this.assetsRepo.upsert(
            assetsData.map((asset) => ({
                asset_name: asset.symbol,
                asset_symbol: asset.symbol,
                base_currency: asset.currency_base,
                quote_currency: asset.currency_quote,
                currency_group: asset.currency_group,
                instrument_type: InstrumentType.FOREX,
                exchange: {
                    exchange_id: exchange_id
                }
            })),
            ["asset_symbol", "exchange"]
        )
    }

    async getCommodityAssets(exchange_id: string) {
        const commodityAssets = await this.getAssetsFrom12Data("commodities")
        const assetsData: CommodityAssets[] = commodityAssets.data
        await this.assetsRepo.upsert(
            assetsData.map((asset) => ({
                asset_name: asset.name,
                asset_symbol: asset.symbol,
                category: asset.category,
                instrument_type: InstrumentType.COMMODITY,
                exchange: {
                    exchange_id: exchange_id
                }
            })),
            ["asset_symbol", "exchange"]
        )
    }

    async syncAssets(exchange_id: string) {
        const exchange = await this.exchangeRepo.findOne({
            where: {
                exchange_id: exchange_id
            },
            relations: {
                market: true
            },
            select: {
                exchange_id: true,
                exchange_code: true,
                market: {
                    market_id: true,
                    market_symbol: true
                }
            }
        })

        if (!exchange) {
            throw new ConflictException("Exchange not found")
        }

        switch (exchange.market.market_symbol) {
            case "STOCK":
                await this.getStockAssets(exchange_id, exchange.exchange_code)
                break;
            case "CRYPTO":
                await this.getCryptoAssets(exchange_id, exchange.exchange_code)
                break;
            case "FOREX":
                await this.getForexAssets(exchange_id)
                break;
            case "COMMODITY":
                await this.getCommodityAssets(exchange_id)
                break;
            default:
                throw new BadRequestException("Invalid market symbol" + exchange.market.market_symbol)
        }

        return {
            success: true,
            message: "Assets synced successfully",
        }
    }

    async getAssets(user_type: UserType, dto: GetAssets) {
        const isAdmin = user_type === UserType.ADMIN;

        const { page, limit, search, exchange_id, instrument_type } = dto;


        const where: FindOptionsWhere<Assets>[] = []

        const baseCondition: FindOptionsWhere<Assets> = {
            ...(isAdmin ? {} : { is_active: true }),
            ...(exchange_id ? { exchange: { exchange_id } } : {}),
            ...(instrument_type ? { instrument_type: instrument_type } : {}),
        }

        if (search) {
            where.push(
                { ...baseCondition, asset_name: ILike(`%${search}%`) },
                { ...baseCondition, asset_symbol: ILike(`%${search}%`) }
            )
        } else {
            where.push(baseCondition)
        }

        const [data, total] = await this.assetsRepo.findAndCount({
            where,
            relations: {
                exchange: {
                    market: true
                }
            },
            select: {
                asset_id: true,
                asset_name: true,
                asset_symbol: true,
                instrument_type: true,
                exchange: {
                    exchange_id: true,
                    exchange_name: true,
                    exchange_code: true,
                    market: {
                        market_id: true,
                        market_symbol: true
                    }
                }
            },
            order: {
                asset_name: 'ASC',
            },
            skip: (page - 1) * limit,
            take: limit,
        })

        return {
            success: true,
            message: "Assets fetched successfully",
            data,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        }
    }

    async getTimeSeriesDataOfAssetFrom12Data(dto: GetTimeSeriesDTO) {
        const response = await firstValueFrom(
            this.httpService.get(
                'https://api.twelvedata.com/time_series',
                {
                    params: {
                        apikey: process.env.TWELVE_DATA_API_KEY,
                        ...dto
                    }
                }
            )
        )

        return response.data
    }

    async syncAssetTimeSeriesData(dto: SyncTimeSeriesDTO) {
        const asset = await this.assetsRepo.findOne({
            where: {
                asset_id: dto.asset_id,
                is_active: true
            },
            select: {
                asset_id: true,
                asset_symbol: true
            }
        })

        if (!asset) {
            throw new NotFoundException("Asset Not Found")
        }

        const updatedTimeSeriesData = await this.getTimeSeriesDataOfAssetFrom12Data({
            symbol: asset.asset_symbol,
            outputsize: dto.outputsize,
            interval: dto.interval,
            date: dto.date
        })

        const metaData = updatedTimeSeriesData.meta

        await this.timeSeriesRepo.upsert(
            updatedTimeSeriesData.values.map((timeSeries) => ({
                asset: {
                    asset_id: asset.asset_id
                },
                open: timeSeries.open,
                high: timeSeries.high,
                low: timeSeries.low,
                close: timeSeries.close,
                volume: timeSeries.volume,
                datetime: timeSeries.datetime,
                interval: metaData.interval,
            })),
            ["asset", "interval", "datetime"]
        )

        return {
            status: true,
            message: "Time Series Data Synced Successfully",
        }

    }

    async findTimeSeriesData(dto: SyncTimeSeriesDTO) {
        return this.timeSeriesRepo.find({
            where: {
                asset: {
                    asset_id: dto.asset_id
                },
                interval: dto.interval,
            },
            order: {
                datetime: 'DESC'
            },
            take: dto.outputsize,
        })
    }

    async getTimeSeriesData(dto: SyncTimeSeriesDTO) {
        let timeSeriesData = await this.findTimeSeriesData(dto)

        if (!timeSeriesData || timeSeriesData.length === 0) {
            await this.syncAssetTimeSeriesData(dto)
            timeSeriesData = await this.findTimeSeriesData(dto)
        }

        return {
            status: true,
            message: "Time Series Data Fetched Successfully",
            data: timeSeriesData
        }
    }
}
