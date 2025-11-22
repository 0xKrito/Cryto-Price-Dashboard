// 主逻辑脚本

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('crypto-container');
    const lastUpdatedEl = document.getElementById('last-updated');

    // 存储卡片元素引用
    const cardMap = new Map(); // symbol -> element

    // 初始化
    init();

    // 点击时间重载页面
    if (lastUpdatedEl) {
        lastUpdatedEl.addEventListener('click', () => {
            window.location.reload();
        });
        lastUpdatedEl.title = "Click to reload"; // 添加提示
        lastUpdatedEl.textContent = "Click to reload"; // 默认显示，防止加载失败时无法刷新
        lastUpdatedEl.style.cursor = "pointer";
    }

    async function init() {
        // 1. 先从 LI.FI 获取基础信息 (Logo, 名称) 并创建卡片
        await fetchMetadata();

        // 2. 连接 WebSocket 获取实时数据
        connectWebSocket();
    }

    async function fetchMetadata() {
        if (!config.coins || config.coins.length === 0) {
            container.innerHTML = '<div class="loading">请在 config.js 中配置币种</div>';
            return;
        }

        // 清空容器
        container.innerHTML = '';

        try {
            // 并行请求 LI.FI API 获取每个代币的信息
            const promises = config.coins.map(async (coinConfig) => {
                const { chain, token } = coinConfig.lifi;
                const url = `https://li.quest/v1/token?chain=${chain}&token=${token}`;

                try {
                    const response = await fetch(url);
                    if (!response.ok) throw new Error(`API Error: ${response.status}`);
                    const data = await response.json();
                    return {
                        ...coinConfig,
                        logo: data.logoURI,
                        name: data.name || token
                    };
                } catch (error) {
                    console.error(`Error fetching metadata for ${token} on ${chain}:`, error);
                    // 降级处理：如果没有获取到 logo，显示默认或空
                    return {
                        ...coinConfig,
                        logo: '',
                        name: token
                    };
                }
            });

            const coinsData = await Promise.all(promises);

            // 创建卡片
            coinsData.forEach(coinData => {
                const card = createCard(coinData);
                container.appendChild(card);
                // 建立 symbol 到卡片的映射，方便 WS 更新
                cardMap.set(coinData.symbol, card);
            });

        } catch (error) {
            console.error('Error in fetchMetadata:', error);
            container.innerHTML = `<div class="loading">Initialization failed<br><small>${error.message}</small></div>`;
        }
    }

    function createCard(coinData) {
        const card = document.createElement('div');
        card.className = 'crypto-card';
        card.dataset.symbol = coinData.symbol; // 方便调试

        // 如果没有 logo，显示首字母占位
        const logoHtml = coinData.logo
            ? `<img src="${coinData.logo}" alt="${coinData.name}" class="crypto-logo">`
            : `<div class="crypto-logo-placeholder">${coinData.name.substring(0, 1)}</div>`;

        card.innerHTML = `
            <div class="card-header">
                ${logoHtml}
                <div class="crypto-name">${coinData.symbol}</div>
            </div>
            <div class="crypto-price-container">
                <div class="crypto-price">--</div>
            </div>
            <div class="crypto-change">
                <span class="change-value">--%</span>
            </div>
        `;
        return card;
    }

    function connectWebSocket() {
        const ws = new WebSocket('wss://fstream.binance.com/ws');

        ws.onopen = () => {
            console.log('Connected to Binance Futures WS');
            // 订阅
            const streams = config.coins.map(c => c.symbol.toLowerCase() + '@ticker');
            const subscribeMsg = {
                method: "SUBSCRIBE",
                params: streams,
                id: 1
            };
            ws.send(JSON.stringify(subscribeMsg));
        };

        ws.onmessage = (event) => {
            const message = JSON.parse(event.data);
            handleMessage(message);
        };

        ws.onclose = () => {
            console.log('Disconnected. Reconnecting in 5s...');
            setTimeout(connectWebSocket, 5000);
        };

        ws.onerror = (error) => {
            console.error('WS Error:', error);
        };
    }

    function handleMessage(message) {
        // 处理 Ticker 数据
        // Binance Ticker Event: { e: "24hrTicker", s: "BTCUSDT", c: "lastPrice", P: "percentChange", ... }
        if (message.e === '24hrTicker') {
            updateCard(message);
            updateLastUpdatedTime();
        }
    }

    function updateCard(data) {
        const symbol = data.s;
        const card = cardMap.get(symbol);
        if (!card) return;

        const priceEl = card.querySelector('.crypto-price');
        const changeEl = card.querySelector('.crypto-change');
        const changeValEl = card.querySelector('.change-value');

        // Binance Data:
        // c: Last Price
        // P: Price Change Percent

        if (data.c !== undefined) {
            const price = parseFloat(data.c);
            priceEl.textContent = config.currency_symbol + formatPrice(price);
        }

        if (data.P !== undefined) {
            const change = parseFloat(data.P);
            const changeFormatted = change.toFixed(2) + '%';

            changeEl.classList.remove('change-up', 'change-down');
            if (change >= 0) {
                changeEl.classList.add('change-up');
                changeValEl.innerHTML = `<span class="change-icon">▲</span> ${changeFormatted}`;
            } else {
                changeEl.classList.add('change-down');
                changeValEl.innerHTML = `<span class="change-icon">▼</span> ${changeFormatted}`;
            }
        }

        // 调整字体
        adjustFontSize(card.querySelector('.crypto-price'));
    }

    function formatPrice(price) {
        return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function updateLastUpdatedTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        if (lastUpdatedEl) {
            lastUpdatedEl.textContent = `updated: ${timeString}`;
        }
    }

    function adjustFontSize(priceEl) {
        if (!priceEl) return;
        let size = 2.5; // 初始 rem
        priceEl.style.fontSize = `${size}rem`;

        const parent = priceEl.parentElement;
        while (priceEl.scrollWidth > parent.clientWidth && size > 1) {
            size -= 0.1;
            priceEl.style.fontSize = `${size}rem`;
        }
    }

    // 窗口调整时重新计算所有字体
    window.addEventListener('resize', () => {
        document.querySelectorAll('.crypto-price').forEach(adjustFontSize);
    });
});
