const COINS = [
    { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin' },
    { id: 'ethereum', symbol: 'ETH', name: 'Ethereum' },
    { id: 'solana', symbol: 'SOL', name: 'Solana' },
    { id: 'ripple', symbol: 'XRP', name: 'XRP' }
]

const return_prices = async (req, res) => {
    const api_key = process.env.COINGECKO_API_KEY
    if (!api_key) {
        return res.status(503).json({ error: 'Crypto price service is not configured.' })
    }

    const ids = COINS.map(coin => coin.id).join(',')
    const url = new URL('https://api.coingecko.com/api/v3/simple/price')
    url.searchParams.set('ids', ids)
    url.searchParams.set('vs_currencies', 'usd')
    url.searchParams.set('include_24hr_change', 'true')

    try {
        const upstream = await fetch(url, {
            headers: { 'x-cg-demo-api-key': api_key },
            signal: AbortSignal.timeout(10000)
        })

        if (!upstream.ok) {
            console.error(`CoinGecko request failed with status ${upstream.status}`)
            return res.status(502).json({ error: 'Crypto prices are temporarily unavailable.' })
        }

        const data = await upstream.json()
        const prices = COINS.map(coin => {
            const price = data[coin.id]
            if (typeof price?.usd !== 'number') {
                throw new Error(`Missing USD price for ${coin.id}`)
            }

            return {
                id: coin.id,
                symbol: coin.symbol,
                name: coin.name,
                priceUsd: price.usd,
                change24hPercent: typeof price.usd_24h_change === 'number' ? price.usd_24h_change : null
            }
        })

        return res.json({ prices, updatedAt: new Date().toISOString() })
    } catch (error) {
        console.error('Unable to retrieve CoinGecko prices:', error.message)
        return res.status(502).json({ error: 'Crypto prices are temporarily unavailable.' })
    }
}

module.exports = { return_prices }
