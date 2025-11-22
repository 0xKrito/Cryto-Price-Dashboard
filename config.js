
const config = {
    // 监控的加密货币列表((https://docs.li.fi/))
    coins: [
        { symbol: 'BTCUSDT', lifi: { chain: 'BTC', token: 'BTC' } },
        { symbol: 'ETHUSDT', lifi: { chain: '1', token: 'ETH' } },
        { symbol: 'SOLUSDT', lifi: { chain: 'SOL', token: 'SOL' } },
        { symbol: 'DOGEUSDT', lifi: { chain: 'BSC', token: 'DOGE' } },
        { symbol: 'XRPUSDT', lifi: { chain: 'BSC', token: 'XRP' } }
    ],

    // 显示货币符号 (仅用于显示，实际价格取决于symbol)
    currency_symbol: '$'
};
