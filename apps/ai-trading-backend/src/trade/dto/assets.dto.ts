
export class StockAsset {
    symbol: string
    name: string
    currency: string
    exchange: string
    mic_code: string
    country: string
    type: string
    figi_code: string | null
    cfi_code: string | null
}

export class CryptoAsset {
    symbol: string
    currency_base: string
    currency_quote: string
}

export class ForexAsset {
    symbol: string
    currency_base: string
    currency_quote: string
    currency_group: string
}

export class CommodityAssets {
    symbol: string
    name: string
    category: string
    description: string
}