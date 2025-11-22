# Cryto-Price-Dashboard / 加密货币价格看板

https://private-user-images.githubusercontent.com/127674206/517684262-fc4733d1-013d-45bb-91fa-761ecdbc8be2.mp4

[English](#english) | [中文](#chinese)

<a name="english"></a>
## English

### Overview
**Cryto-Price-Dashboard** is a beautiful, real-time cryptocurrency price dashboard designed to be used as a live desktop wallpaper with tools like Wallpaper Engine. It features a modern glassmorphism design and provides instant price updates.

### Features
- **Real-time Data**: Connects to Binance WebSocket API for live price updates.
- **Metadata Integration**: Fetches high-quality token information via the LI.FI API.
- **Glassmorphism UI**: A sleek, dark-themed interface with glassmorphism effects, perfect for desktop backgrounds.
- **Responsive Design**: Automatically adjusts the grid layout to fit different screen resolutions.
- **Configurable**: Easily add or remove tokens and customize settings via a simple configuration file.
- **Resilient**: Includes auto-reconnection logic. Click 'Updated' in the top-right corner to force a reload.

### Installation & Usage
1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/crypto-wallpaper.git
   ```
2. **Run locally**:
   Simply open `index.html` in any modern web browser.
3. **Set as Wallpaper**:
   - **Wallpaper Engine**: Import the `index.html` file into Wallpaper Engine to use it as an active desktop background.

### Configuration
You can customize the displayed cryptocurrencies by editing the `config.js` file.

**Example `config.js`**:
```javascript
const config = {
    coins: [
        // symbol: Binance Symbol (e.g., BTCUSDT)
        // lifi: Chain ID and Token Symbol for metadata (logo/name), see docs for details
        { symbol: 'BTCUSDT', lifi: { chain: 'BTC', token: 'BTC' } },
        { symbol: 'ETHUSDT', lifi: { chain: '1', token: 'ETH' } },
        // Add more coins here...
    ],
    currency_symbol: '$'
};
```
- **symbol**: The trading pair symbol on Binance (e.g., `BTCUSDT`).
- **lifi.chain**: The blockchain key for the token (e.g., `BTC`, `1`, `BSC`, `AVAX`, `SOL`).
- **lifi.token**: The token symbol on that chain.

### Technologies Used
- HTML5
- CSS3 (Flexbox, Grid, Glassmorphism)
- JavaScript (ES6+, WebSocket, Fetch API)
- [Binance WebSocket API](https://developers.binance.com/docs/derivatives/usds-margined-futures/websocket-api-general-info)
- [LI.FI API](https://docs.li.fi/)
- Antigravity

---

<a name="chinese"></a>
## 中文 (Chinese)

### 简介
**Cryto-Price-Dashboard** 是一个美观、实时的加密货币价格仪表盘，可利用 Wallpaper Engine 等工具作为动态桌面壁纸使用。它采用现代的玻璃拟态设计风格，并提供毫秒级的价格更新。

### 功能特点
- **实时数据**: 连接 Binance WebSocket API，获取实时价格推送。
- **元数据集成**: 通过 LI.FI API 获取高质量的代币信息。
- **玻璃拟态 UI**: 精致的深色主题界面，带有磨砂玻璃效果，非常适合作为桌面背景。
- **响应式设计**: 自动调整网格布局以适应不同的屏幕分辨率。
- **高度可配置**: 通过简单的配置文件即可轻松添加或删除代币。
- **稳定可靠**: 包含断线自动重连逻辑，点击右上角Updated可强制重载。

### 安装与使用
1. **克隆仓库**:
   ```bash
   git clone https://github.com/yourusername/crypto-wallpaper.git
   ```
2. **本地运行**:
   直接在任何现代浏览器中打开 `index.html` 文件即可预览。
3. **设置为壁纸**:
   - **Wallpaper Engine**: 将 `index.html` 文件导入 Wallpaper Engine 即可作为动态壁纸使用。

### 配置指南
您可以通过编辑 `config.js` 文件来自定义显示的加密货币。

**`config.js` 示例**:
```javascript
const config = {
    coins: [
        // symbol: Binance 合约交易对符号 (例如 BTCUSDT)
        // lifi: 用于获取元数据(Logo/名称)的链 ID 和代币符号,详情请查看文档
        { symbol: 'BTCUSDT', lifi: { chain: 'BTC', token: 'BTC' } },
        { symbol: 'ETHUSDT', lifi: { chain: '1', token: 'ETH' } },
        // 在此处添加更多代币...
    ],
    currency_symbol: '$'
};
```
- **symbol**: Binance 的交易对符号 (如 `BTCUSDT`)。
- **lifi.chain**: 代币所在的区块链标识 (如 `BTC`, `1`, `BSC`, `AVAX`, `SOL`)。

- **lifi.token**: 该链上的代币符号。

### 技术栈
- HTML5
- CSS3 (Flexbox, Grid, 玻璃拟态效果)
- JavaScript (ES6+, WebSocket, Fetch API)
- [Binance WebSocket API](https://developers.binance.com/docs/zh-CN/derivatives/usds-margined-futures/websocket-api-general-info)
- [LI.FI API](https://docs.li.fi/zh-hans-api-reference/)

- Antigravity
